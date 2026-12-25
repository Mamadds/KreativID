import { useEffect } from 'react';
import { useI18n } from '@/lib/i18n';

// Change the WhatsApp number here (international format, digits only).
export const WHATSAPP_NUMBER = '447378785551';

// ElevenLabs agent "KreativID — Assistant du site". The agent's prompt, voice
// and limits are managed in the ElevenLabs dashboard, not in this code.
const ELEVENLABS_AGENT_ID = 'agent_3601maqew33yfcxt6fe6m43yeb53';
// Pinned to one version, with an integrity hash: if the file on unpkg ever changes,
// the browser refuses to run it. To update: change the version, then recompute the hash
// (curl -sL <url> | openssl dgst -sha384 -binary | openssl base64 -A).
const ELEVENLABS_WIDGET_SCRIPT = 'https://unpkg.com/@elevenlabs/convai-widget-embed@0.35.0/dist/index.js';
const ELEVENLABS_WIDGET_INTEGRITY = 'sha384-DQJX0vl/05nV3wHxwUL07gVha8qWJE5EQCZt3gXW1iAV7+wktICds2Ir+EwAX6Mi';

/**
 * Adds the ElevenLabs chat/voice widget (bottom-right corner). It is created in
 * the browser only, so the pre-rendered HTML stays clean and nothing is added twice.
 */
export function ChatWidget() {
  useEffect(() => {
    if (!document.querySelector('elevenlabs-convai')) {
      const widget = document.createElement('elevenlabs-convai');
      widget.setAttribute('agent-id', ELEVENLABS_AGENT_ID);
      document.body.appendChild(widget);
    }
    if (!document.querySelector(`script[src="${ELEVENLABS_WIDGET_SCRIPT}"]`)) {
      const script = document.createElement('script');
      script.src = ELEVENLABS_WIDGET_SCRIPT;
      script.integrity = ELEVENLABS_WIDGET_INTEGRITY;
      script.crossOrigin = 'anonymous';
      script.referrerPolicy = 'no-referrer';
      script.async = true;
      script.type = 'text/javascript';
      document.body.appendChild(script);
    }
  }, []);
  return null;
}

const whatsappCopy = {
  en: { label: 'Chat on WhatsApp', text: 'Hello KreativID, I’m coming from your website and I’d like to talk about a project.' },
  fr: { label: 'Discuter sur WhatsApp', text: 'Bonjour KreativID, je viens de votre site et j’aimerais parler d’un projet.' },
};

/** Floating WhatsApp chat link (bottom-left corner). Opens a chat, not a call. */
export function WhatsAppButton() {
  const { lang } = useI18n();
  const copy = whatsappCopy[lang];
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(copy.text)}`;
  return (
    <a className="whatsapp-button" href={href} target="_blank" rel="noopener noreferrer" aria-label={copy.label} data-tooltip={copy.label}>
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
      </svg>
    </a>
  );
}
