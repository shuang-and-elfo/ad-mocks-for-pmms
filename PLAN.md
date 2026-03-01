# Snap Ad Mock Generator — Plan

## V1 (current / in progress)

**Scope:** Snap Ad Mock Generator so PMMs can create on-brand ad mocks quickly.

**Features:**
- **Brand info:** Brand Name (text), Headline / Tagline (text), Brand Logo (file upload)
- **Format & surface:** Format type (Snap Ad / Domino), Surface (Story / Spotlight), CTA text
- **Snap Ad creative:** Ad creative image (upload), Destination URL
- **Domino:** Tile count (1 / 3 / 4), per-tile (product name, price, image upload), background image upload
- **Options:** Include iPhone frame
- **Output:** Live mock preview, export (e.g. PNG via html-to-image)

**Tech:** React, Vite, Tailwind, client-side only (no backend).

---

## V2 — Plan

### 2.1 Generate Headline (GPT taglines)

**Idea:**  
“Generate headline” button → call GPT to suggest **5 taglines** for the PMM, based on the **brand name**.

**Behavior:**
- In Brand Info, next to “Headline / Tagline”, add a button: **“Generate headline”**.
- On click: send current **Brand Name** to GPT with a prompt like: “Suggest 5 short, punchy taglines for a Snap ad for this brand. One per line.”
- Show the 5 options in the UI (e.g. list or chips); PMM can pick one to set as Headline / Tagline.

**Possibility:** **High.**

- GPT (OpenAI API or compatible) is a good fit for short, creative copy.
- You need a **backend or serverless function** to call the API so the API key is never in the frontend. Optionally use an existing backend or a small Vercel/Netlify/Cloudflare function.
- Effort: low–medium (API key, one endpoint, simple prompt, UI to show 5 and apply one).
- Cost: small (per request, few tokens).

**Risks / notes:**
- Need to handle loading and errors in the UI.
- If you stay frontend-only, you’d need a “backend-for-frontend” or proxy; avoid putting the API key in the client.

---

### 2.2 Pull image from website

**Idea:**  
Pull **product or hero images** from the **brand’s website** (e.g. from a URL the PMM pastes).

**Behavior:**
- PMM enters **brand website URL** (e.g. `https://brand.com`).
- Trigger: e.g. “Pull images from URL” or “Fetch hero/product images”.
- Backend (or serverless) fetches the page, finds candidate images (hero, product, og:image, etc.), returns a small set of image URLs (or base64).
- UI shows thumbnails; PMM picks one (or more for Domino tiles) to use as creative / tile / background.

**Possibility:** **Medium.**

- **Doable:** A backend can fetch the URL, parse HTML (e.g. Cheerio/jsdom), collect `<img>` and meta tags (`og:image`, `twitter:image`), optionally filter by size or selector (e.g. hero, product sections). Return URLs or proxy and return base64.
- **Why medium and not trivial:**
  - **CORS:** Browser cannot fetch arbitrary URLs from the client; **must** go through your backend.
  - **Scraping:** Some sites block or throttle; legal/ToS vary by site.
  - **“Hero” vs “product”:** Heuristics (e.g. largest image, `og:image`, class names) are best-effort; no single rule works for every site.
- **Effort:** medium (backend endpoint, HTML fetch + parse, image extraction + optional filtering, UI to pick from N images).
- **Cost:** backend compute + bandwidth; no GPT needed for this part.

**Risks / notes:**
- Respect robots.txt and site terms where possible.
- Timeouts and errors (4xx/5xx, no images found) should be handled in UI.
- Optional: cache or rate-limit per domain to avoid hammering a site.

---

## Summary

| Feature                    | Possibility | Depends on                          |
|---------------------------|------------|-------------------------------------|
| Generate headline (GPT)   | **High**   | Backend/serverless + API key        |
| Pull image from website   | **Medium** | Backend/serverless + fetch + parse  |

Both v2 features assume a **small backend or serverless layer** (e.g. one Node/TS service or a few Vercel/Netlify/CF functions). The current app is client-only, so v2 is a good moment to add that thin backend.

---

## Suggested V2 implementation order

1. **Generate headline** — smaller surface area, clear value, easy to ship.
2. **Pull image from website** — add “Website URL” input and “Fetch images” flow; reuse existing image slots (creative, domino tiles, background) for the chosen image(s).

If you want, next step can be a concrete API shape (request/response) and UI copy for each feature, or a minimal backend sketch (e.g. one Vercel function for GPT and one for image fetch).
