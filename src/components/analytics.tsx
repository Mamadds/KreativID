import { useEffect } from 'react';

// Cloudflare Web Analytics: counts visits without cookies and without personal data,
// so no consent banner is needed. Figures are in the Cloudflare dashboard, under
// Analytics & logs > Web analytics. The token is public by design (it is in every page).
const CLOUDFLARE_BEACON_SCRIPT = 'https://static.cloudflareinsights.com/beacon.min.js';
const CLOUDFLARE_BEACON_TOKEN = '8e542cccdbe34d1fb3a11e148443d4a1';

// Only the real site is counted: the test site and local previews stay out of the figures.
const COUNTED_HOSTS = new Set(['kreativid.com', 'www.kreativid.com']);

/**
 * Loads the Cloudflare Web Analytics beacon in the browser, once. The beacon finds
 * its settings in the data-cf-beacon attribute and follows in-page navigation itself.
 * Cloudflare updates this file in place, so it cannot be pinned with an integrity hash.
 */
export function Analytics() {
	useEffect(() => {
		if (!COUNTED_HOSTS.has(window.location.hostname)) return;
		if (document.querySelector('script[data-cf-beacon]')) return;
		const script = document.createElement('script');
		script.type = 'module';
		script.src = CLOUDFLARE_BEACON_SCRIPT;
		script.setAttribute('data-cf-beacon', JSON.stringify({ token: CLOUDFLARE_BEACON_TOKEN }));
		document.head.appendChild(script);
	}, []);
	return null;
}
