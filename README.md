# HUAXING PCBA — English independent website

A static, four-page English website for HUAXING PCBA, built from the supplied HUAXING factory and product photo archive.

## Open it

Open [`index.html`](index.html) directly, or serve the folder locally:

```powershell
cd site
python -m http.server 8000
# http://localhost:8000/
```

There is no build step, framework, package install or runtime external request. Upload the contents of this `site/` folder to any static host.

## Pages

| Page | File | Role |
|---|---|---|
| Home | [`index.html`](index.html) | Fixed product-category rail; five photographic product spreads; three field notes; quote CTA |
| Products | [`products.html`](products.html) | Five product families, representative samples and the capability ledger |
| About | [`about.html`](about.html) | Factory story, timeline, record, process-control list and quality proof |
| Contact | [`contact.html`](contact.html) | Contact details, inquiry form and "Get a Quote" submit button |

All four pages link to each other through the fixed header. The mobile menu carries the same four links plus the quote CTA.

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
- **Homepage structure:** the left rail stays fixed while the right column scrolls through large on-site photographs. Each product family has a numbered editorial spread; the three field notes interrupt the sequence rather than sitting in a generic "advantages" row.
- **Avoided:** hero carousel, icon-card grid, dark cyber gradient, stock imagery, rounded template cards.
- Motion is limited to a restrained reveal and image hover; `prefers-reduced-motion` is respected.

The design-system record is kept beside this deliverable at `../design-system/huaxing-pcba/MASTER.md`.

## Imagery and fonts

All 30 photographs, the logo and the favicon come from the supplied archive in `../深信大-素材包-20261222`:

- `01-工业控制`, `02-通信与物联网`, `03-消费电子与音频`, `04-通用PCB工艺`: product photographs on the home and products pages.
- `05-公司-工厂-认证`: team, visitor, reception, IQC, GKG line, logo and site mark.
- `06-更多产品实拍`: the tall bare-board macro (`新版网页_PCB_DSC06302.webp`).
- `07-更多工厂实拍`: SMT floor, DIP line, placement, reflow, wave, AOI, X-ray and test photographs.

They were resized and converted to WebP; no stock photography, AI-generated imagery or rendered product images were added. Captions preserve the sample names visible in the archive (INTERRA, IoTA, Khadas, StarHub, AudioScape, etc.) as representative builds, not customer endorsements.

Fonts are from Google Fonts and are covered by the SIL Open Font License; see [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt).

## Inquiry form

`contact.html` includes Name, Email, Phone and Message, with the main button labelled **Get a Quote**.

- Client-side validation: required Name, Email and Message; Email format check; optional Phone with digits/country-code check; minimum message length.
- Invalid submit shows an error summary with links to the fields, focuses the summary, preserves every entered value and marks fields with `aria-invalid`.
- Valid submit composes a pre-filled email to `sales@ems-pcba.com` and opens the visitor's email app. The visitor attaches the Gerber/BOM there. The page shows a clear status message and does not clear the form.
- This is a static build, so there is no server-side lead store. For a CRM/backend, replace the `mailto` handoff near the end of [`assets/js/site.js`](assets/js/site.js) with a `fetch()` submission to your endpoint; the validation and error handling can stay as they are.

Contact details shown on the site: `sales@ems-pcba.com`, `+86 755 2314 6369`, Nanchang First Industrial Park, Bao'an District, Shenzhen 518000, Guangdong, China.

## Accessibility and checks

- Skip link, visible focus rings, 44 px minimum interactive targets, semantic heading order, alt text on all images and labelled form controls.
- `prefers-reduced-motion` support and print styles.
- Self-hosted fonts, eager hero preload, lazy loading below the fold, explicit image dimensions and no third-party network requests.
- Checked with Edge/Playwright at 1440, 1024, 768, 390 and 320 px: no horizontal overflow, no broken images, no console errors. Rail navigation, mobile menu, anchor positioning and form validation were exercised.
- Images and internal links were verified with a local link checker.

## Structure

```text
site/
├─ index.html
├─ products.html
├─ about.html
├─ contact.html
├─ favicon.png
├─ README.md
└─ assets/
   ├─ css/site.css
   ├─ js/site.js
   ├─ fonts/ (Archivo, Inter, IBM Plex Mono + OFL.txt)
   └─ img/ (30 WebP photographs + logo)
```

