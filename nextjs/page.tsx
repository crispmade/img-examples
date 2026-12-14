// Next.js App Router dynamic Open Graph metadata example using CrispMade Img Signed URLs.
// Zero extra dependencies, zero font bundling, zero edge invocation bloat.
import crypto from 'node:crypto';
import type { Metadata } from 'next';

function buildCrispMadeUrl(template: string, params: Record<string, string>) {
  const publicId = process.env.CRISPMADE_PUBLIC_ID!;
  const signingSecret = process.env.CRISPMADE_SIGNING_SECRET!;

  const entries = [['key', publicId], ...Object.entries(params)]
    .filter(([, v]) => Boolean(v))
    .sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));

  const query = new URLSearchParams(entries).toString();
  const sig = crypto
    .createHmac('sha256', signingSecret)
    .update(`/${template}?${query}`)
    .digest('hex')
    .slice(0, 32);

  return `https://img.crispmade.com/v1/img/${encodeURIComponent(template)}?${query}&sig=${sig}`;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const title = `How we cut OG image rendering latency to 80ms (${params.slug})`;
  const ogImage = buildCrispMadeUrl('og-dark', {
    badge: 'ENGINEERING',
    title,
    subtitle: 'Zero headless browsers, HMAC Signed URLs cached globally at the edge.',
    brand: 'Acme Engineering',
    domain: 'acme.dev',
  });

  return {
    title,
    openGraph: {
      title,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      images: [ogImage],
    },
  };
}

export default function BlogPostPage() {
  return null;
}
