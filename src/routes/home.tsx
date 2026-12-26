import { useState } from 'react';
import type { Route } from './+types/home';
import { seo, SITE_ORIGIN } from '@/lib/seo';
import { SOCIAL_PROFILES } from '@/lib/social';
import { I18nProvider } from '@/lib/i18n';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ProjectDialog } from '@/components/project-dialog';
import { Hero } from '@/components/home/hero';
import { Studio } from '@/components/home/studio';
import { Expertise } from '@/components/home/expertise';
import { Packages } from '@/components/home/packages';
import { Work } from '@/components/home/work';
import { Process } from '@/components/home/process';
import { Contact } from '@/components/home/contact';
import { ChatWidget, WhatsAppButton } from '@/components/contact-shortcuts';

const DESCRIPTION = 'The brain of a product. The soul of a brand. KreativID makes mobile apps, SaaS, brand identities, data dashboards and AI-made films, with logic and character.';

// Tells Google who runs the site and which social profiles belong to it.
const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_ORIGIN}/#organization`,
  name: 'KreativID',
  url: `${SITE_ORIGIN}/`,
  logo: `${SITE_ORIGIN}/apple-touch-icon.png`,
  image: `${SITE_ORIGIN}/og-image.png`,
  description: DESCRIPTION,
  sameAs: SOCIAL_PROFILES.map((profile) => profile.url),
};

export function meta({ location }: Route.MetaArgs) {
  return seo({ location }, { title: 'KreativID — Not off the shelf. Off the script.', description: DESCRIPTION, image: '/og-image.png', jsonLd: ORGANIZATION });
}

export default function HomePage() {
  const [open, setOpen] = useState(false);
  const onStart = () => setOpen(true);
  return <I18nProvider><SiteHeader onStart={onStart} /><main><Hero onStart={onStart} /><Studio /><Expertise onStart={onStart} /><Packages onStart={onStart} /><Work onStart={onStart} /><Process /><Contact onStart={onStart} /></main><SiteFooter /><ProjectDialog open={open} onClose={() => setOpen(false)} /><WhatsAppButton /><ChatWidget /></I18nProvider>;
}
