"""Zero-dependency Python helper for CrispMade Img (https://img.crispmade.com)."""

import hashlib
import hmac
import json
import os
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen


def build_signed_img_url(
    template: str,
    public_id: str,
    signing_secret: str,
    params: dict,
    origin: str = "https://img.crispmade.com",
) -> str:
    pairs = [("key", public_id)]
    for k, v in params.items():
        if v is not None and str(v) != "":
            pairs.append((k, str(v)))
    pairs.sort(key=lambda item: (item[0], item[1]))

    query = urlencode(pairs)
    canonical = f"/{template}?{query}"
    sig = hmac.new(signing_secret.encode("utf-8"), canonical.encode("utf-8"), hashlib.sha256).hexdigest()[:32]
    return f"{origin.rstrip('/')}/v1/img/{quote(template, safe='')}?{query}&sig={sig}"


def render_to_file(api_key: str, template: str, params: dict, out_path: str = "card.png") -> None:
    payload = json.dumps({"template": template, "format": "png", "params": params}).encode("utf-8")
    req = Request(
        "https://img.crispmade.com/v1/render",
        data=payload,
        method="POST",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
    )
    with urlopen(req, timeout=15) as resp:
        data = resp.read()
        with open(out_path, "wb") as f:
            f.write(data)
        print(
            f"Saved {out_path} ({len(data)} bytes, {resp.headers.get('x-render-ms')}ms, "
            f"remaining={resp.headers.get('x-credits-remaining')})"
        )


if __name__ == "__main__":
    print(
        build_signed_img_url(
            template="og-dark",
            public_id=os.getenv("CRISPMADE_PUBLIC_ID", "pub_demo"),
            signing_secret=os.getenv("CRISPMADE_SIGNING_SECRET", "cms_demo_secret"),
            params={"title": "Dynamic OG Images from Python", "brand": "Acme Labs"},
        )
    )
