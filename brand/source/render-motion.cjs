// Turns the animated pages written by facebook-motion.cjs into MP4 videos (H.264, 30 fps, silent AAC track).
// Microsoft Edge runs headless; through the DevTools protocol every CSS animation is paused and seeked
// frame by frame, each frame is captured and piped into ffmpeg. A cover image is saved for each video.
// Usage: node render-motion.cjs <outDir> [filter]
//   outDir: the folder written by facebook-motion.cjs (motion-jobs.json, src/)
//   filter: only render jobs whose output name contains this text
// Needs Node 22+ (built-in WebSocket), Microsoft Edge and ffmpeg on PATH (or EDGE_PATH / FFMPEG_PATH).
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const EDGE = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const FFMPEG = process.env.FFMPEG_PATH || 'ffmpeg';
const [outDir, filter = ''] = process.argv.slice(2);
if (!outDir) {
  console.error('Usage: node render-motion.cjs <outDir> [filter]');
  process.exit(1);
}
const jobs = JSON.parse(fs.readFileSync(path.join(outDir, 'motion-jobs.json'), 'utf8')).filter((j) => j.out.includes(filter));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function connect(url) {
  const ws = new WebSocket(url);
  let id = 0;
  const pending = new Map();
  const waiters = [];
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) p.reject(new Error(msg.error.message));
      else p.resolve(msg.result);
    } else if (msg.method) {
      for (let i = waiters.length - 1; i >= 0; i--)
        if (waiters[i].method === msg.method) { waiters[i].resolve(msg.params); waiters.splice(i, 1); }
    }
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const n = ++id;
    pending.set(n, { resolve, reject });
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  const once = (method) => new Promise((resolve) => waiters.push({ method, resolve }));
  return new Promise((resolve, reject) => {
    ws.addEventListener('open', () => resolve({ send, once, close: () => ws.close() }));
    ws.addEventListener('error', reject);
  });
}

async function main() {
  const port = 9300 + Math.floor(Math.random() * 600);
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'kreativid-motion-'));
  const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
    '--allow-file-access-from-files', '--force-device-scale-factor=1', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'],
  { stdio: 'ignore' });
  let pageWs = null, browserWs = null;
  for (let i = 0; i < 100 && !pageWs; i++) {
    await sleep(200);
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const pg = list.find((x) => x.type === 'page');
      if (pg) pageWs = pg.webSocketDebuggerUrl;
      browserWs = (await (await fetch(`http://127.0.0.1:${port}/json/version`)).json()).webSocketDebuggerUrl;
    } catch { /* Edge still starting */ }
  }
  if (!pageWs) throw new Error('Edge did not start');
  const cdp = await connect(pageWs);
  await cdp.send('Page.enable');
  const seek = (ms) => cdp.send('Runtime.evaluate', { expression: `window.__seek(${ms})`, awaitPromise: true });

  for (const job of jobs) {
    const started = Date.now();
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: job.w, height: job.h, deviceScaleFactor: 1, mobile: false });
    const url = 'file:///' + encodeURI(path.resolve(outDir, 'src', job.html).replace(/\\/g, '/'));
    const loaded = cdp.once('Page.loadEventFired');
    await cdp.send('Page.navigate', { url });
    await loaded;
    await cdp.send('Runtime.evaluate', {
      expression: 'new Promise(function(r){(function c(){document.body&&document.body.dataset.ready?r(1):setTimeout(c,30);})();})',
      awaitPromise: true,
    });

    if (process.env.STILLS) {
      // Check mode: STILLS="1000,4200" saves PNG stills at those times instead of encoding the video.
      const dir = path.join(outDir, 'stills');
      fs.mkdirSync(dir, { recursive: true });
      for (const ms of process.env.STILLS.split(',').map(Number)) {
        await seek(ms);
        const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(dir, `${path.basename(job.html, '.html')}-${ms}.png`), Buffer.from(shot.data, 'base64'));
      }
      console.log(`stills ${job.html}`);
      continue;
    }

    const out = path.join(outDir, job.out);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const ff = spawn(FFMPEG, ['-y', '-loglevel', 'error',
      '-f', 'image2pipe', '-framerate', String(job.fps), '-c:v', 'mjpeg', '-i', '-',
      '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000',
      '-map', '0:v', '-map', '1:a', '-shortest',
      // Edge JPEG frames are full-range BT.601: convert to the limited-range BT.709 that players and Facebook expect.
      '-vf', 'scale=in_range=full:out_range=limited:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
      '-c:v', 'libx264', '-preset', 'slow', '-tune', 'animation', '-crf', '17', '-profile:v', 'high',
      '-r', String(job.fps), '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', out], { stdio: ['pipe', 'ignore', 'inherit'] });
    const closed = new Promise((r) => ff.on('close', r));
    ff.stdin.on('error', () => { /* reported through the exit code */ });

    const frames = Math.round(job.duration * job.fps);
    for (let f = 0; f < frames; f++) {
      await seek((f * 1000) / job.fps);
      const shot = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 95 });
      if (!ff.stdin.write(Buffer.from(shot.data, 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    const code = await closed;

    if (job.poster) {
      await seek(job.posterMs);
      const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(outDir, job.poster), Buffer.from(shot.data, 'base64'));
    }
    const secs = ((Date.now() - started) / 1000).toFixed(0);
    console.log(`${code === 0 ? 'ok ' : 'ERR'} ${job.out}  ${frames} frames, ${secs}s`);
  }

  cdp.close();
  try { const b = await connect(browserWs); await b.send('Browser.close'); } catch { edge.kill(); }
  await sleep(500);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* Edge may still hold a file */ }
}

main().catch((err) => { console.error(err); process.exit(1); });
