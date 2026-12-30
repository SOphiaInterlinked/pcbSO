# HUAXING PCBA — English independent website

A static, twenty-three-page English website for HUAXING PCBA, built from the supplied HUAXING factory and product photo archive.

## Open it

Open [`index.html`](index.html) directly, or serve the folder locally:

```powershell
cd site
python -m http.server 8000
# http://localhost:8000/
```

There is no build step, framework or package install. Upload the contents of this `site/` folder to any static host. The only external requests happen when a visitor submits one of the forms (see "Forms" below).

## Pages

| Page | File | Role |
|---|---|---|
| Home | [`index.html`](index.html) | Full-width photographic flow; floating glass navigation; five product spreads; three field notes; quote CTA |
| Products | [`products.html`](products.html) | Five product families, representative samples and the capability ledger |
| Industries | [`industries.html`](industries.html) | Six image-led sector cards, a priority filter and the Industries hub |
| Industrial Control PCB | [`industrial-control-pcb.html`](industrial-control-pcb.html) | Sector page: boards, buyer priorities, capabilities and a Get a Quote CTA |
| Telecom & IoT PCB | [`telecom-iot-pcb.html`](telecom-iot-pcb.html) | Sector page: boards, buyer priorities, capabilities and a Get a Quote CTA |
| Consumer & Audio PCB | [`consumer-audio-pcb.html`](consumer-audio-pcb.html) | Sector page: boards, buyer priorities, capabilities and a Get a Quote CTA |
| Automotive PCB | [`automotive-pcb.html`](automotive-pcb.html) | Sector page: boards, buyer priorities, capabilities and a Get a Quote CTA |
| Medical PCB | [`medical-pcb.html`](medical-pcb.html) | Sector page: boards, buyer priorities, capabilities and a Get a Quote CTA |
| Power & Energy PCB | [`power-energy-pcb.html`](power-energy-pcb.html) | Sector page: boards, buyer priorities, capabilities and a Get a Quote CTA |
| About | [`about.html`](about.html) | Factory story, timeline, record, process-control list and quality proof |
| How It Works | [`how-it-works.html`](how-it-works.html) | Six gates from file intake to shipment, with a six-gate signal map and output panels |
| Shipping & Delivery | [`shipping.html`](shipping.html) | Packaging, lead time, EXW / FOB freight terms and tracking; quotation-governed details |
| FAQ | [`faq.html`](faq.html) | Ten practical buyer answers on files, MOQ, DFM, capability, quality, lead time, shipping and visits |
| Design Guides | [`design-guides.html`](design-guides.html) | One long-form guide: 4-layer selection, stackup diagram and prototype checks |
| Blog | [`blog.html`](blog.html) | Two dated notes with summaries, links to full articles and a Send inquiry CTA |
| HASL, ENIG or OSP? | [`blog-surface-finish.html`](blog-surface-finish.html) | Blog article: surface finish selection with four sections and a Send inquiry CTA |
| PCB Quote Files | [`blog-quote-files.html`](blog-quote-files.html) | Blog article: what to send and skip for a quote, with four sections and a Send inquiry CTA |
| Contact | [`contact.html`](contact.html) | Contact details, inquiry form and "Get a Quote" submit button |
| Quote | [`quote.html`](quote.html) | Dedicated **Get a Quote** page: board-spec RFQ form, review steps and RFQ checklist |
| Price Estimator | [`price/index.html`](price/index.html) | `/price/` live reference: layer, thickness, size, quantity, finish, USD total and rough lead time; Contact-prefill handoff |
| Privacy Policy | [`privacy-policy.html`](privacy-policy.html) | Website privacy policy: contact/quotation data, form providers, cookies, retention, choices and contact |
| Terms of Service | [`terms-of-service.html`](terms-of-service.html) | Quotes & orders, payment, lead time & delivery, after-sales and contact |
| 404 | [`404.html`](404.html) | Designed error page with a route band; noindex and `/pcbSO/`-prefixed links |

All twenty-three pages share the floating header. The nine top-level items — Home, Products, Industries, About, How It Works, Shipping, Price, Resources and Contact — are mirrored in the mobile menu; Resources opens Design Guides, Blog and FAQ. The Get a Quote CTA opens `quote.html` and is also in the mobile menu. The header switches to the full-screen menu at 1100px and below; from 1101–1360px the nine items use their compact spacing. The Quote page is marked by the filled header CTA rather than a primary-nav underline. Industry pages mark Industries; FAQ, Design Guides and Blog pages mark Resources and their active child; the Price page marks Price. Privacy Policy, Terms of Service and 404 are utility pages with no primary current item, so the resting indicator is hidden; the legal pages remain reachable from the footer and 404's root-prefixed navigation.

## Content spine — the three only-this-factory points

1. **Power-grade fabrication:** 20 oz heavy copper, up to 32 layers, 2.5 mil HDI line/space, 4 mil laser microvias, selective heavy-copper hybrids. The homepage gives this its own dark-green field note with a real board macro.
2. **One roof, nine SMT lines and four DIP lines:** PCB fabrication, BOM sourcing, SMT, DIP, coating, test and box build run inside the 45,000 m² Shenzhen factory. The photographic "One roof" field note carries the scale numbers.
3. **Certified, checked and traceable:** IATF 16949, ISO 13485-qualified processes, UL 796 / E354321, ISO 9001:2015, ISO 14001:2015, IPC Class 2/3. Inline 3D SPI, 100% AOI coverage, digital X-ray and full traceability. The black quality field note carries this point.

The same three points reappear in the products ledger, factory record and quality section so that the site has one consistent storyline rather than a list of unrelated claims.

## Design direction

The site follows the user-approved card **A — SOLDER MASK EDITORIAL** (one of three photo-derived directions shown before any UI was written).

- **Primary:** bright solder-mask green `#0A6F4B`, sampled from the green PCB series and lifted by the 2026-12-25 BRIGHT SIGNAL pass.
- **Secondary:** factory steel blue `#3F8DA4`, sampled from cleanroom/equipment photographs.
- **Accent:** ENIG gold `#F2BD4E`; aqua signal `#35E8C6`; paper `#F7FAF5`; carbon `#0A1611`; certificate-seal red only for form errors.
- **Type:** Archivo (expanded display), Inter (body), IBM Plex Mono (technical labels), all self-hosted.
- **Homepage structure:** the page now runs full width. The navigation floats above the hero, and the content scrolls through large on-site photographs, numbered product spreads and three interleaved field notes.
- **Navigation:** a floating horizontal top bar with the new HX monogram + HUAXING PCBA lockup left, Home / Products / Industries / About / How It Works / Shipping / Price / Resources / Contact centred, and the Get a Quote CTA right (opens `quote.html`). Resources is a native `<details>` dropdown for Design Guides, Blog and FAQ. It is transparent over the homepage hero, turns into dark translucent glass with a thin border and backdrop blur after scrolling, and uses signal green `#B6F34A` with aqua `#35E8C6` for hover, gradient active indicators and focus rings. The header uses a compact nine-item arrangement from 1101–1360px and switches to the hamburger menu at 1100px and below; the Quote page marks the CTA itself as current. The old left rail and its reserved space are gone.
- **Brand refresh — PRECISION GREEN (2026-12-23):** The old orange-ring logo and its favicon are gone. The new identity is a custom single-line HX monogram, joined like a PCB trace, with one signal-green node at the crossing. It sits beside a heavy Archivo HUAXING wordmark and a signal-green PCBA suffix. Header and footer share the lockup; the favicon is a dark rounded tile carrying the same mark. Signal-green accents now continue into the cover stamp dot and the section-number rules.
- **Bright Signal palette pass (2026-12-25):** keeps the Solder Mask Editorial structure and lifts the system to primary `#0A6F4B`, paper `#F7FAF5`, gold `#F2BD4E` and steel `#3F8DA4`; aqua `#35E8C6` joins signal green `#B6F34A` in the active-page indicator, hover fills, route map and deep-green glows. The type system and photography are unchanged.
- **Mobile navigation:** HX/wordmark lockup plus a circular hamburger; opening it reveals a full-screen dark menu with nine top-level items (including a nested Resources group for Design Guides, Blog and FAQ), a signal-to-aqua CTA and factory contact details. Main and footer content is made inert while open, focus is trapped, Escape closes it, and the body scroll is locked. The header uses this menu at 1100px and below.
- **FAQ page:** A paper page hero with the GKG/YS24 placement line, a three-topic jump index, ten native `<details>` accordion answers in three groups and a sticky green **Ask an engineer** panel. Answers lead with a bold conclusion, then the detail. The same Q&A is published as FAQPage JSON-LD. The side panel stacks below the questions under 1024px, and the hero plate is hidden under 960px so the answers stay close to the top.
- **How It Works page:** A mint dot-grid hero with a deep-green six-gate transfer map, a second six-gate detail list with "You get" output panels, and a green route CTA. The map links jump to matching gate IDs and is hidden under 960px; the page adds no new photographs.
- **Shipping & Delivery page:** A mint dot-grid hero with a white dispatch-label summary, then four cards covering Packaging, Lead time, Freight & trade terms (EXW / FOB / DDP where it fits) and Tracking. "Subject to quotation" notes guard details that vary by order. The label hides below 960px and the four cards remain.
- **Quote page:** A paper photo hero with the H1 "Get a Quote" using the archive test-bench photograph, followed by a structured board-spec form with an RFQ checklist aside, then a green post-submit band ("What happens next."). The form asks for quantity, layers, length, width, board thickness, surface finish, lead time, Gerber status and email. The hero photograph is hidden below 960px. The header CTA and mobile CTA carry the current state for this page.
- **Industries hub:** a deep-green hero with the H1 "Industries We Serve", a giant outline "06", and six image-led cards. The cards are filterable by High reliability, Heavy copper, RF & high speed, Volume assembly and Long lifecycle, with an All industries reset and a live result line. Every card is a stretched link to its sector page; the filter is a button group, so the page also works without JavaScript (filters hidden, all six cards visible). A deep-green closing CTA sends other applications to the Quote page.
- **Industry pages:** six pages, each with a page hero, a three-link jump index, a "What boards this industry uses" section with four board types, a dark "What they care about" section with four buyer priorities, a "What we can do" section with three capability groups and four proof points, and a bottom Get a Quote band. The Industries nav item is active throughout. The pages reuse archive imagery and do not add photographs.
- **Resources navigation:** a native `<details>` dropdown under Resources (Design Guides / Blog / FAQ). It opens on click, closes on Escape or outside click, carries an active child state, and repeats as a nested group in the mobile menu. No JavaScript is needed to open it; the existing script only adds close/focus behavior.
- **Legal footer:** all pages carry Privacy Policy and Terms of Service links in the footer legal row. The footer Explore list has eleven links, including Price estimator.
- **Design Guides page:** a paper guide hero with the H1 "Design Guides" and a bare-board plate, then one long-form article: five numbered sections, a CSS signal/ground/power/signal stackup figure, a sticky contents rail on desktop and a Send inquiry closing CTA. The contents rail is hidden below 1023px so the article starts immediately.
- **Blog page:** a mint dot-grid masthead with the H1 "Blog" and a count/latest line, then two post rows with date, category, title, summary and a full-row read link. A closing Send inquiry CTA cross-links Design Guides. Each post has its own page with four sections, related reading, date/category metadata and a Send inquiry CTA. Blog, BlogPosting and TechArticle JSON-LD are included.
- **Price Estimator page:** a deep-green hero with a giant outline dollar mark, then a white calculator board that overlaps the hero: a six-control form on the left and a dark green reference panel on the right. It shows the USD total, per-board reference and rough working-day lead time as the fields change; the required "Reference price only — final price is subject to quotation." line sits at the bottom of the panel. The Send button opens the Contact form with the selected specs and reference already written into the message.
- **Legal pages:** Privacy Policy and Terms of Service use a deep-green legal hero with a document seal, then a paper reading layout with numbered sections, a sticky contents rail on desktop and an inline contents disclosure on mobile. Terms follows the requested quotes & orders, payment, lead time & delivery, after-sales and contact structure; payment terms point to the quotation/order confirmation, and after-sales uses the factory's actual quality and RMA-record language.
- **404 page:** a mint dot-grid error spread with the H1 "Page not found.", a decorative 404, the reused `bare-pcb-stack.webp` plate and a dark route band with six links. It uses `/pcbSO/` root paths so GitHub Pages can serve it from a nested missing URL; it is noindex and has no primary current item.
- **Avoided in page content:** hero carousel, icon-card grid, stock imagery, rounded template cards. The dark glass treatment is limited to the navigation so the editorial content and photographs remain intact.
- Motion is limited to a restrained reveal, image hover and indicator transitions; `prefers-reduced-motion` is respected.

The design-system record is kept beside this deliverable at `../design-system/huaxing-pcba/MASTER.md`.

## Imagery and fonts

All 31 photographs come from the supplied archive in `../深信大-素材包-20261222`:

- `01-工业控制`, `02-通信与物联网`, `03-消费电子与音频`, `04-通用PCB工艺`: product photographs on the home and products pages.
- `05-公司-工厂-认证`: team, visitor, reception, IQC and GKG/YS24 placement-line imagery. The archive's old orange logo is no longer used.
- `06-更多产品实拍`: the tall bare-board macro (`新版网页_PCB_DSC06302.webp`).
- `07-更多工厂实拍`: SMT floor, DIP line, placement, reflow, wave, AOI, X-ray and test photographs.

The photographs were resized and converted to WebP. The HX brand mark, wordmark lockup and favicon are original vector assets made for this refresh; no stock photography, AI-generated photographic imagery or rendered product images were added. Captions preserve the sample names visible in the archive (INTERRA, IoTA, Khadas, StarHub, AudioScape, etc.) as representative builds, not customer endorsements. The Shipping & Delivery page is typographic; the Quote page reuses the existing test-bench photograph. The Industries hub and six sector pages reuse existing archive photographs: `industrial-interra.webp`, `telecom-gsm.webp`, `consumer-khadas.webp`, `factory-board-hand.webp`, `factory-aoi.webp` and `bare-pcb-gold.webp`. The Design Guides and Blog pages reuse `bare-pcb-stack.webp`, `bare-pcb-gold.webp` and `factory-board-hand.webp`. No new images were added for any of these pages.

Fonts are from Google Fonts and are covered by the SIL Open Font License; see [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt).

## Price estimator model

The Price page is a static, client-side tool at `price/index.html` and the URL `/price/`. A head script normalizes `/price` to `/price/` when the host serves the directory index without a trailing slash.

- Inputs: layers (1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32), board thickness (0.8–3.0 mm), length and width (10–600 mm), quantity (5–10,000), and surface finish (HASL, ENIG, OSP, Immersion silver).
- Reference total: bare-board USD model with board area, a layer-count factor, a setup allowance by layer count, finish and thickness factors and a volume factor. The page shows both the total and a per-board reference.
- Lead time: approximate working days based on layer count, thickness and quantity; confirmed after DFM.
- The model assumes standard FR-4, 1 oz copper, a bare board and standard electrical test. Assembly, components, stencils, heavy copper, special laminates, controlled impedance, hard gold, custom test, coating, freight, duties and taxes are quoted separately.
- The form writes the selections and references to the Contact form through query parameters; the Contact script copies them into the message, shows a temporary "Price estimator" notice and sets the inquiry subject to "Price estimator inquiry". On success the notice and subject override are cleared.
- The reference is not a quotation. The written quotation and order confirmation control the final price, lead time and payment terms.

## Forms

The site has two submission forms, both with the main button labelled **Get a Quote**. Industry-page CTAs link to the Quote page; the Design Guides and Blog CTAs link to the Contact inquiry form. The Price page's button opens the Contact inquiry form with its selected specs and reference already in the message; it is a GET handoff, not a third delivery endpoint.

- `contact.html`: Name, Email, Phone, Company and Message.
- `quote.html`: a structured PCB RFQ — Quantity, Layers, Length (mm), Width (mm), Board thickness, Surface finish, Lead time, Gerber files and Email. The Quote form uses `data-subject="New quote request"`; the Contact form keeps the default inquiry subject.

### Validation and delivery

- Contact validation: required Name, Email and Message; Email format check; optional Phone with digits/country-code check; optional Company; minimum message length.
- Quote validation: required Quantity (whole number), Layers, Length and Width (positive mm), Board thickness, Surface finish, Lead time, Gerber files and Email. The broader selects include "Not sure" so the buyer can still start the quote.
- Invalid submit on either form shows an error summary with links to the fields, focuses the summary, preserves every entered value and marks fields with `aria-invalid`.
- Valid submit sends the request to two destinations in parallel:
  1. **QQ email** through FormSubmit (`https://formsubmit.co/ajax/2510763805@qq.com`).
  2. **Class inquiry system** through `https://inquiry-proxy.cpu152650311.workers.dev/inquiry` with `source: 郭佳唯`, `site_url`, `page` and the shared `_honey` value.
- The Quote form does not ask for a name; it uses the email as the reply address and sends the readable spec summary as the message with the sender name "Quote request (website)". The Contact form sends its own Name, Email, Phone, Company and Message.
- The visitor stays on the page, sees a "Sending…" state, then `Thank you — your inquiry has been received.` for Contact or `Thank you — your quote request has been received. If you have files, email them to 2510763805@qq.com.` for Quote when the class system accepts the record. The form is cleared on success. The button is disabled while the requests are in flight.
- FormSubmit email is fire-and-forget from the page's point of view: if the class record succeeds but FormSubmit fails, the visitor still sees the success message and the failure is logged to the console. If the class record fails, the page shows the returned message or the form's fallback validation message / `Network error — please try again.`
- Neither form accepts file uploads. The Quote page marks Gerber status in the form and asks the buyer to email Gerber files (and a BOM for turnkey assembly) after submitting.
- Without JavaScript each form falls back to a normal `POST` to `https://formsubmit.co/2510763805@qq.com` (email only, FormSubmit's hosted confirmation page), with `_next` returning to its own page. The class-system submission requires JavaScript.
- FormSubmit is a free relay for static sites. **Before the first lead can be delivered, the owner must click the activation link that FormSubmit emails to `2510763805@qq.com` after the first submission.** That activation has been completed for this site. To change the recipient, update the `action`, `data-endpoint`, hidden `_next`, and the addresses around the forms; to change the class-system source, edit `SOURCE` in [`assets/js/site.js`](assets/js/site.js).
- Each form includes a hidden `_honey` honeypot field to reduce bot spam. FormSubmit's own CAPTCHA is disabled.
- The `mailto:` fallback has been removed. Contact email addresses are displayed as plain text; all inquiry delivery happens through the forms.

Contact details shown on the site: `2510763805@qq.com`, `+86 755 2314 6369`, Nanchang First Industrial Park, Bao'an District, Shenzhen 518000, Guangdong, China.

## SEO and structured data

- The FAQ page publishes FAQPage JSON-LD matching its 10 visible answers.
- Design Guides publishes TechArticle JSON-LD; the Blog index publishes Blog JSON-LD; the two posts publish BlogPosting JSON-LD with headline, description, date, image, author/publisher and URL.
- Dates, headings and summaries are visible in the page as well as in structured data. Each editorial page has one H1, descriptive meta description and internal links back to Design Guides, Blog, FAQ, Quote or Contact. Privacy Policy and Terms of Service have descriptive titles, meta descriptions and effective-date `time` elements; the 404 page is `noindex`.
- The structured-data URLs use the current GitHub Pages origin `https://sophiainterlinked.github.io/pcbSO/`. The 404 page's root-prefixed links also assume the current `/pcbSO/` project path. If the site moves to a custom domain, update those URLs, the 404 `pcbSO` prefix and the FormSubmit `_next` return paths before launch.

## Accessibility and checks

- Skip link, visible focus rings, 44 px minimum interactive targets, semantic heading order, alt text on all images and labelled form controls.
- `prefers-reduced-motion` support and print styles.
- Self-hosted fonts, eager hero preload, lazy loading below the fold, explicit image dimensions and no third-party requests before the inquiry form is submitted.
- Checked with Edge/Playwright at 1440, 1361, 1360, 1101, 1100, 1024, 960, 900, 768, 390 and 320 px across all 23 pages: no horizontal overflow, no broken images, no console errors. The privacy, terms, price and 404 pages were also spot-checked at 961, 901, 761 and 760px. Transparent/scrolled header states, hover indicator, active-page indicator, keyboard focus, smooth anchor offsets, mobile menu focus trap and form validation were exercised.
- The FAQ page was checked for 10 answers, exclusive accordion opening, Enter-key toggling, index anchor offsets, sticky aside at desktop, the hidden hero plate under 960px, the nested Resources group and valid FAQPage JSON-LD. How It Works was checked for six route links, six gate IDs, route-anchor offsets, the map hide under 960px and one active nav state on every primary-nav page. Shipping & Delivery was checked for its four cards, quotation-governed notes, label hide below 960px and EXW / FOB copy. The Quote page was checked for its Get a Quote heading, three steps, CTA current state, all nine form controls and both error-summary and successful form submissions with endpoints stubbed. The Industries hub was checked for six cards, card links, the five priority filters and All reset, live result counts, card-click navigation, the no-JS fallback and its mobile menu. All six industry pages were checked for their H1, three sections, three jump links, four board types, four buyer concerns, three capability blocks, four proof points, bottom Get a Quote CTA and active Industries state. The Resources menu was checked for click/keyboard opening, Escape and outside-click closing, current child state and the nested mobile group. Design Guides was checked for its H1, five article sections, stackup figure, contents jumps, desktop-only contents rail and Send inquiry CTA. Blog was checked for two dated rows with article links; both posts were checked for four sections, related reading, a Send inquiry CTA and BlogPosting JSON-LD. The Price page was checked for default results, live changes, invalid input, the no-slash `/price` normalization, the Contact prefill handoff and a successful prefilled inquiry. Privacy has ten sections; Terms has the five requested sections and the factory's stated lead-time, quality, RMA and EXW / FOB facts. The 404 page was served from a nested missing path with HTTP 404, noindex, six routes and working root-prefixed navigation. The navigation switch was exercised at 1101/1100px. All 23 pages were run through axe-core WCAG 2.1 A/AA at 1440px and 390px with zero violations; gradient backgrounds are not machine-verifiable, so the token pairs were contrast-tested separately.
- The new HX lockup and favicon were rendered at favicon, mobile, header and footer sizes; the retired `logo-huaxing.png` file is no longer in the site or package.
- Images and internal links were verified with a local link checker.

## Structure

```text
site/
├─ index.html
├─ products.html
├─ industries.html
├─ industrial-control-pcb.html
├─ telecom-iot-pcb.html
├─ consumer-audio-pcb.html
├─ automotive-pcb.html
├─ medical-pcb.html
├─ power-energy-pcb.html
├─ about.html
├─ how-it-works.html
├─ shipping.html
├─ faq.html
├─ design-guides.html
├─ blog.html
├─ blog-surface-finish.html
├─ blog-quote-files.html
├─ quote.html
├─ contact.html
├─ privacy-policy.html
├─ terms-of-service.html
├─ 404.html
├─ price/
│  └─ index.html
├─ favicon.svg
├─ favicon.png
├─ README.md
└─ assets/
   ├─ css/site.css
   ├─ js/site.js
   ├─ fonts/ (Archivo, Inter, IBM Plex Mono + OFL.txt)
   └─ img/ (31 WebP photographs + hx-mark.svg)
```

