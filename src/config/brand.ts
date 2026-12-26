// Override for a different production origin or deployment environment.
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://ternoak.com');
