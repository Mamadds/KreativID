/**
 * KreativID's public profiles. The footer links to each one, and the home
 * page's structured data lists them as schema.org `sameAs`, so Google can tie
 * them to kreativid.com. Add a profile here once it is ready to be shown.
 */
export const SOCIAL_PROFILES = [
	{ name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61598255994180' },
	{ name: 'Instagram', url: 'https://www.instagram.com/kreatividentity/' },
	{ name: 'X', url: 'https://x.com/kreatividentity' },
] as const;

/** The X account that link previews of the site are credited to (`twitter:site`). */
export const X_HANDLE = '@kreatividentity';
