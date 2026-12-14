import crypto from 'node:crypto';

export function buildSignedImgUrl({
  template,
  publicId,
  signingSecret,
  params = {},
  origin = 'https://img.crispmade.com',
}) {
  const entries = [['key', publicId], ...Object.entries(params)]
    .filter(([, v]) => v !== undefined && v !== null && String(v) !== '')
    .sort((a, b) => a[0].localeCompare(b[0]) || String(a[1]).localeCompare(String(b[1])));

  const query = new URLSearchParams(entries).toString();
  const canonical = `/${template}?${query}`;
  const sig = crypto
    .createHmac('sha256', signingSecret)
    .update(canonical)
    .digest('hex')
    .slice(0, 32);

  return `${origin.replace(/\/$/, '')}/v1/img/${encodeURIComponent(template)}?${query}&sig=${sig}`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const publicId = process.env.CRISPMADE_PUBLIC_ID || 'pub_demo';
  const signingSecret = process.env.CRISPMADE_SIGNING_SECRET || 'cms_demo_secret';
  const url = buildSignedImgUrl({
    template: 'og-dark',
    publicId,
    signingSecret,
    params: {
      badge: 'RELEASE NOTES',
      title: 'Edge-Cached Dynamic Open Graph Cards',
      brand: 'Acme Engineering',
      domain: 'acme.dev',
    },
  });
  console.log(url);
}
