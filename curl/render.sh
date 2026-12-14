#!/usr/bin/env bash
set -euo pipefail

: "${CRISPMADE_API_KEY:?Set CRISPMADE_API_KEY first}"

curl -sS -X POST https://img.crispmade.com/v1/render \
  -H "Authorization: Bearer ${CRISPMADE_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{
    "template": "og-dark",
    "format": "png",
    "dpr": 1,
    "params": {
      "badge": "LAUNCH",
      "title": "Dynamic OG Cards in Under 100ms",
      "brand": "Acme Labs",
      "domain": "acme.dev"
    }
  }' \
  --output og-card.png

echo "Saved og-card.png"
