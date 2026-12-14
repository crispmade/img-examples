package main

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"net/url"
	"os"
)

func SignedImgURL(template, publicID, signingSecret string, params map[string]string) string {
	q := url.Values{}
	q.Set("key", publicID)
	for k, v := range params {
		if v != "" {
			q.Set(k, v)
		}
	}
	encoded := q.Encode() // Go's url.Values.Encode sorts keys lexicographically
	mac := hmac.New(sha256.New, []byte(signingSecret))
	mac.Write([]byte("/" + template + "?" + encoded))
	sig := hex.EncodeToString(mac.Sum(nil))[:32]
	return "https://img.crispmade.com/v1/img/" + url.PathEscape(template) + "?" + encoded + "&sig=" + sig
}

func main() {
	pub := os.Getenv("CRISPMADE_PUBLIC_ID")
	if pub == "" {
		pub = "pub_demo"
	}
	secret := os.Getenv("CRISPMADE_SIGNING_SECRET")
	if secret == "" {
		secret = "cms_demo_secret"
	}

	fmt.Println(SignedImgURL("og-dark", pub, secret, map[string]string{
		"badge":  "ENGINEERING",
		"title":  "Dynamic Open Graph Images from Go",
		"brand":  "Acme Systems",
		"domain": "acme.dev",
	}))
}
