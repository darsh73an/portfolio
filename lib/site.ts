const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = new URL(
  configuredOrigin ||
    (vercelOrigin ? `https://${vercelOrigin}` : "http://localhost:3000"),
);
