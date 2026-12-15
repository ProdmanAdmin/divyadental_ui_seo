# SEO Score History: Dr. Divya's Phoenix Dental Care

Internal record. Add one column or row after every deploy and every monthly audit. Lighthouse figures are single runs (scores move a few points between runs); "live" means the public website, "local" means the production build tested on our machine before deploy.

## Website health score (our audit method: 5 sections, issues subtract points)

| Date | Score | Technical SEO | Performance | UI/UX | AEO | Security | Note |
|---|---|---|---|---|---|---|---|
| 12 Oct 2026 | **54** | 29 | 59 | 65 | 73 | 67 | First audit (client report) |
| 27 Oct 2026 | **78** | 87 | 72 | 65 | 89 | 78 | After October SEO work + header fix (client report) |
| **15 Dec 2026 (live, after deploy)** | **94** | 88 | 99 | 98 | 92 | 93 | Designer UI v1.3 + December SEO fixes, verified on the live site |

Open issues after this deploy (verified 15 Dec): T7 Search Console/Analytics (High), T13 thin category pages (Medium), T10 `http://www` takes 2 redirects (Low), T15 Tamil version (Low), A3 more FAQs (Low), A5 testimonials decision (Medium), A6 timings to confirm against Google (Medium), A7 text in images (Low), P7 legacy JavaScript (Low), U10 gallery hidden (Low), U11 map (Low), S4 old domain (High, see note). Fixed in this deploy: P1 to P6, U1 to U9, S1, T8, A4.

**Note on S4:** `phoenixdentalcare.in` now shows a different clinic ("Phoenix Dental", Behala, Kolkata). It is not Divya's domain, so it cannot be redirected; our site no longer refers to it. Close S4 once Divya confirms she never owned it.

## Lighthouse, phone (Performance / Accessibility / Best Practices / SEO)

| Page | 12 Oct live | 27 Oct live | 15 Dec live (before deploy) | 15 Dec local (new code) | After deploy live |
|---|---|---|---|---|---|
| Home | 39 / 74 / 100 / 92 | 60 / 86 / 100 / 100 | 46 / 86 / 100 / 100 | 91 / 100 / 100 / 100 | **95 / 100 / 100 / 100** |
| Services | 98 / 90 / 100 / 100 | 91 / 96 / 100 / 100 | 98 / 96 / 100 / 100 | 97 / 96 / 100 / 100 | **99 / 100 / 100 / 100** |
| Root Canal | 81 / 90 / 100 / 100 | 95 / 96 / 100 / 100 | 97 / 96 / 100 / 100 | 97 / 96 / 100 / 100 | **99 / 100 / 100 / 100** |
| Contact | 100 / 91 / 100 / 100 | 99 / 93 / 100 / 100 | 98 / 93 / 100 / 100 | 97 / 100 / 100 / 100 | **98 / 100 / 100 / 100** |

Local Services and Root Canal accessibility was measured before the December contrast fixes; Home, Contact and Privacy reached 100 after them.

## Lighthouse, desktop

| Page | 12 Oct live | 27 Oct live | 15 Dec live (before deploy) | 15 Dec local (new code) | After deploy live |
|---|---|---|---|---|---|
| Home | 64 / 74 / 100 / 92 | 64 / 86 / 100 / 100 | 71 / 86 / 100 / 100 | 94 / 96 / 100 / 100 | **90 / 100 / 100 / 100** |
| Services | 90 / 90 / 100 / 92 | 98 / 96 / 100 / 100 | 99 / 96 / 100 / 100 | 100 / 96 / 100 / 100 | **99 / 100 / 100 / 100** |
| Root Canal | 75 / 90 / 100 / 92 | 100 / 96 / 100 / 100 | 100 / 96 / 100 / 100 | 100 / 96 / 100 / 100 | **100 / 100 / 100 / 100** |
| Contact | 100 / 91 / 100 / 100 | 99 / 93 / 100 / 100 | 100 / 93 / 100 / 100 | 100 / 92 / 100 / 100 | **100 / 100 / 100 / 100** |

## Page weight and main-content time, Home on a phone

| Date | Page weight | Main content appears (LCP) |
|---|---|---|
| 12 Oct live | 11.9 MB | 8.7 s |
| 15 Dec live (before deploy) | 11.9 MB | 60 s (slow test network) |
| 15 Dec local (new code) | 0.4 MB | 3.6 s |
| **15 Dec live (after deploy)** | **0.4 MB** | **2.8 s** |

## SEO structure checks (every page in the sitemap)

| Date | Pages | Problems | Checks |
|---|---|---|---|
| 27 Oct live | 22 | 0 | Title ≤ 60, description, canonical on the official domain, one h1, heading order, alt text, Open Graph, structured data, no old domain |
| 15 Dec local (new code) | 24 | 0 | Same checks, plus Privacy Policy and Terms of Use pages |
| **15 Dec live (after deploy)** | **24** | **0** | Same checks; security headers 5/5; manifest icons, llms.txt, sameAs live |

## How to measure after deploy

```bash
npx -y lighthouse@12 https://drdivyaphoenixdental.com/ --quiet            # phone
npx -y lighthouse@12 https://drdivyaphoenixdental.com/ --preset=desktop --quiet
```
Repeat for `/services/`, `/services/root-canal-treatment/`, `/contact/`, or ask Claude to run the full after-deploy check, and fill in the last column.
