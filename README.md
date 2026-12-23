# HUAXING PCBA — English independent website

A static, four-page English website for HUAXING PCBA, built from the supplied HUAXING factory and product photo archive.

## Open it

Open [`index.html`](index.html) directly, or serve the folder locally:

```powershell
cd site
python -m http.server 8000
# http://localhost:8000/
```

There is no build step, framework or package install. Upload the contents of this `site/` folder to any static host. The only external request happens when a visitor submits the inquiry form (see "Inquiry form" below).

## Pages

| Page | File | Role |
|---|---|---|
| Home | [`index.html`](index.html) | Full-width photographic flow; floating glass navigation; five product spreads; three field notes; quote CTA |
| Products | [`products.html`](products.html) | Five product families, representative samples and the capability ledger |
| About | [`about.html`](about.html) | Factory story, timeline, record, process-control list and quality proof |
| Contact | [`contact.html`](contact.html) | Contact details, inquiry form and "Get a Quote" submit button |

All four pages link to each other through the floating header. The mobile menu carries the same four links plus the quote CTA.

## Content spine — the three only-this-factory points

1. **Power-grade fabrication:** 20 oz heavy copper, up to 32 layers, 2.5 mil HDI line/space, 4 mil laser microvias, selective heavy-copper hybrids. The homepage gives this its own dark-green field note with a real board macro.
2. **One roof, nine SMT lines and four DIP lines:** PCB fabrication, BOM sourcing, SMT, DIP, coating, test and box build run inside the 45,000 m² Shenzhen factory. The photographic "One roof" field note carries the scale numbers.
3. **Certified, checked and traceable:** IATF 16949, ISO 13485-qualified processes, UL 796 / E354321, ISO 9001:2015, ISO 14001:2015, IPC Class 2/3. Inline 3D SPI, 100% AOI coverage, digital X-ray and full traceability. The black quality field note carries this point.

The same three points reappear in the products ledger, factory record and quality section so that the site has one consistent storyline rather than a list of unrelated claims.

## Design direction

The site follows the user-approved card **A — SOLDER MASK EDITORIAL** (one of three photo-derived directions shown before any UI was written).

- **Primary:** solder-mask green `#0B5C3D`, sampled from the green PCB series.
- **Secondary:** factory steel blue `#486878`, sampled from cleanroom/equipment photographs.
- **Accent:** ENIG gold `#C89B3C`; paper `#F2F0E8`; carbon `#121815`; certificate-seal red only for form errors.
- **Type:** Archivo (expanded display), Inter (body), IBM Plex Mono (technical labels), all self-hosted.
- **Homepage structure:** the page now runs full width. The navigation floats above the hero, and the content scrolls through large on-site photographs, numbered product spreads and three interleaved field notes.
- **Navigation:** a floating horizontal top bar with the new HX monogram + HUAXING PCBA lockup left, Home / Products / About / Contact centred, and the Get a Quote CTA right. It is transparent over the homepage hero, turns into dark translucent glass with a thin border and backdrop blur after scrolling, and uses signal green `#B6F34A` for hover, active indicators and focus rings. The old left rail and its reserved space are gone.
- **Brand refresh — PRECISION GREEN (2026-12-23):** The old orange-ring logo and its favicon are gone. The new identity is a custom single-line HX monogram, joined like a PCB trace, with one signal-green node at the crossing. It sits beside a heavy Archivo HUAXING wordmark and a signal-green PCBA suffix. Header and footer share the lockup; the favicon is a dark rounded tile carrying the same mark. Signal-green accents now continue into the cover stamp dot and the section-number rules.
- **Mobile navigation:** HX/wordmark lockup plus a circular hamburger; opening it reveals a full-screen dark menu with the four primary links, a solid signal-green CTA and factory contact details. Main and footer content is made inert while open, focus is trapped, Escape closes it, and the body scroll is locked.
- **Avoided in page content:** hero carousel, icon-card grid, stock imagery, rounded template cards. The dark glass treatment is limited to the navigation so the editorial content and photographs remain intact.
- Motion is limited to a restrained reveal, image hover and indicator transitions; `prefers-reduced-motion` is respected.

The design-system record is kept beside this deliverable at `../design-system/huaxing-pcba/MASTER.md`.

## Imagery and fonts

All 30 photographs come from the supplied archive in `../深信大-素材包-20261222`:

- `01-工业控制`, `02-通信与物联网`, `03-消费电子与音频`, `04-通用PCB工艺`: product photographs on the home and products pages.
- `05-公司-工厂-认证`: team, visitor, reception, IQC and GKG line imagery. The archive's old orange logo is no longer used.
- `06-更多产品实拍`: the tall bare-board macro (`新版网页_PCB_DSC06302.webp`).
- `07-更多工厂实拍`: SMT floor, DIP line, placement, reflow, wave, AOI, X-ray and test photographs.

The photographs were resized and converted to WebP. The HX brand mark, wordmark lockup and favicon are original vector assets made for this refresh; no stock photography, AI-generated photographic imagery or rendered product images were added. Captions preserve the sample names visible in the archive (INTERRA, IoTA, Khadas, StarHub, AudioScape, etc.) as representative builds, not customer endorsements.

Fonts are from Google Fonts and are covered by the SIL Open Font License; see [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt).

## Inquiry form

`contact.html` includes Name, Email, Phone, Company and Message, with the main button labelled **Get a Quote**.

- Client-side validation: required Name, Email and Message; Email format check; optional Phone with digits/country-code check; optional Company; minimum message length.
- Invalid submit shows an error summary with links to the fields, focuses the summary, preserves every entered value and marks fields with `aria-invalid`.
- Valid submit sends the inquiry to two destinations in parallel:
  1. **QQ email** through FormSubmit (`https://formsubmit.co/ajax/2510763805@qq.com`).
  2. **Class inquiry system** through `https://inquiry-proxy.cpu152650311.workers.dev/inquiry` with `source: sxd25-郭佳唯`, `site_url`, `page` and the shared `_honey` value.
- The visitor stays on the page, sees a "Sending…" state, then `Thank you — your inquiry has been received.` when the class system accepts the record. The form is cleared on success. The button is disabled while the requests are in flight.
- FormSubmit email is fire-and-forget from the page's point of view: if the class record succeeds but FormSubmit fails, the visitor still sees the success message and the failure is logged to the console. If the class record fails, the page shows the returned message or `Please fill in name, email and message.` / `Network error — please try again.`
- Without JavaScript the form falls back to a normal `POST` to `https://formsubmit.co/2510763805@qq.com` (email only, FormSubmit's hosted confirmation page), with `_next` returning to the contact page. The class-system submission requires JavaScript.
- FormSubmit is a free relay for static sites. **Before the first lead can be delivered, the owner must click the activation link that FormSubmit emails to `2510763805@qq.com` after the first submission.** That activation has been completed for this site. To change the recipient, update the `action`, `data-endpoint`, hidden `_next`, and the addresses around the form; to change the class-system source, edit `SITE_ID` in [`assets/js/site.js`](assets/js/site.js).
- The form includes a hidden `_honey` honeypot field to reduce bot spam. FormSubmit's own CAPTCHA is disabled.
- The `mailto:` fallback has been removed. Contact email addresses are displayed as plain text; all inquiry delivery happens through the form.

Contact details shown on the site: `2510763805@qq.com`, `+86 755 2314 6369`, Nanchang First Industrial Park, Bao'an District, Shenzhen 518000, Guangdong, China.

## Accessibility and checks

- Skip link, visible focus rings, 44 px minimum interactive targets, semantic heading order, alt text on all images and labelled form controls.
- `prefers-reduced-motion` support and print styles.
- Self-hosted fonts, eager hero preload, lazy loading below the fold, explicit image dimensions and no third-party requests before the inquiry form is submitted.
- Checked with Edge/Playwright at 1440, 1024, 900, 768, 761, 760, 390 and 320 px: no horizontal overflow, no broken images, no console errors. Transparent/scrolled header states, hover indicator, active-page indicator, keyboard focus, smooth anchor offsets, mobile menu focus trap and form validation were exercised.
- The new HX lockup and favicon were rendered at favicon, mobile, header and footer sizes; the retired `logo-huaxing.png` file is no longer in the site or package.
- Images and internal links were verified with a local link checker.

## Structure

```text
site/
├─ index.html
├─ products.html
├─ about.html
├─ contact.html
├─ favicon.svg
├─ favicon.png
├─ README.md
└─ assets/
   ├─ css/site.css
   ├─ js/site.js
   ├─ fonts/ (Archivo, Inter, IBM Plex Mono + OFL.txt)
   └─ img/ (30 WebP photographs + hx-mark.svg)
```

