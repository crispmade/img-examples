# CrispMade Img — Official Code Examples

Zero-dependency quickstart snippets for [CrispMade Img](https://img.crispmade.com) — a pay-as-you-go programmatic image and Open Graph card rendering API.

- **Sub-100ms sync rendering** from 10 built-in templates or safe HTML
- **HMAC-SHA256 Signed URLs** cached at the global edge (0 credits on cache hits)
- **Non-expiring credits**: 50 free renders on signup, `$9` one-time for 5,000 renders

## Quick Start

Get your free 50-credit API key and signing secret at [img.crispmade.com/#signup](https://img.crispmade.com/#signup), then export:

```bash
export CRISPMADE_API_KEY="cm_live_..."
export CRISPMADE_PUBLIC_ID="pub_..."
export CRISPMADE_SIGNING_SECRET="cms_..."
```

## Included Examples

| Folder | Stack | What it shows |
| --- | --- | --- |
| `curl/` | Shell + cURL | Direct `POST /v1/render` to PNG file and JSON CDN URL |
| `node/` | Node.js 18+ (zero deps) | HMAC Signed URL generator + direct `POST /v1/render` |
| `nextjs/` | Next.js App Router | Dynamic `generateMetadata` Open Graph card helper |
| `python/` | Python 3 (stdlib only) | HMAC Signed URL generator + direct render via `urllib` |
| `go/` | Go 1.21+ (stdlib only) | HMAC Signed URL generator for blogs, SaaS & emails |

## Links

- Live Playground: https://img.crispmade.com/#playground
- API Documentation: https://img.crispmade.com/docs
- Live System Status: https://img.crispmade.com/status
- Support: support@crispmade.com
