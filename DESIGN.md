# Enterprised design notes

How Enterprised looks and sounds, collected from what we've chosen and rejected while building the site. It applies to the marketing site (enterprised.app), docs (docs.enterprised.app), the app (app.enterprised.app) and store themes, so they feel like one product.

Add to this file whenever a style choice is made or rejected. Read it before building any new page or component.

## 1. Feel

- **Light mode only.** White pages, warm tints, one dark brown band at the footer. No dark mode.
- **Calm and minimal.** References we like: [Symmetry](https://www.getsymmetry.com) (buttons, hero), [Medusa](https://medusajs.com) (organised components, isometric line art), [Ghost](https://ghost.org) (buttons, admin), [Loops](https://loops.so) (ribbon, footer), [getdeploying.com](https://getdeploying.com/flyio-vs-render) (compare pages), [Vercel templates](https://vercel.com/templates) (themes gallery).
- **When a section looks busy, remove things** rather than add. Most rejected designs were "too complicated".
- **Colour comes from tinted cards and the ribbon**, not gradients, glows, shadows or icons.

## 2. Colour

### Logo colours

Always in this order, which is also the ribbon order:

| Name   | Hex       | Use |
|--------|-----------|-----|
| Brown  | `#3a292b` | Footer, dark buttons, ribbon stripe 1 |
| Orange | `#ff4f01` | Accent, ribbon stripe 2. Token `--accent #ff5000`; use `#cc3f00` for orange text |
| Purple | `#ad54ff` | Ribbon stripe 3, highlights, progress dots |
| Lilac  | `#d9b3ff` | Ribbon stripe 4, footer corner fill |
| Grey   | `#ebebeb` | Logo grey |

### Neutrals

| Token | Hex |
|-------|-----|
| ink | `#27272a` |
| muted | `#71717a` |
| line | `#e4e4e7` |
| surface | `#f6f4f2` |

### Card tints

Cycle through them in this order so neighbouring cards differ:

1. purple `#f3e8ff`
2. orange `#ffeadd`
3. gray `#f6f4f2`
4. sand `#f1ebe6`

Plain white bordered cards are boring. Use a tint.

## 3. Type

- **Font:** Inter variable, self-hosted in `public/fonts` and preloaded, with a metric-matched Arial fallback. No Google Fonts link: the font visibly swapped on every reload.
- **Headings:** medium or semibold weight, tight tracking, large.
  - Page title: `text-4xl md:text-5xl`.
  - Section title: `text-3xl`.
  - Headings are never shrunk.
- **Body:** about 20% smaller than the browser default. Mobile body is 12.5px.
- **Description under a page title:** big (`text-lg md:text-xl`), muted, relaxed line height. It should say something real, such as what's included, not a four-word slogan.
- **Intro paragraphs:** `text-lg md:text-xl`, full ink colour, max about 3xl wide.
- **Numbers:** use `tabular` for prices and amounts.

## 4. Layout

- **Content width:** 960px for text and grids, `.wrap` at 1200px for header and footer.
- **Section spacing:** `.section` is 56px top and bottom on mobile, 96px on desktop.
- **Product grid** (home, `components/products.tsx`): pill tabs, then square surface tiles with one line icon, name with a chevron and one line of text. It replaced three large tinted cards, which were good for search but heavy to look at. All tiles stay in the HTML.
- **Section titles are centred** on the home page. Page heroes are left-aligned, with an illustration on the right on desktop.
- **Mobile:**
  - Hamburger menu.
  - Smaller text and buttons.
  - Two columns of cards, never one.
  - Illustrations shrink and stay; they are not hidden.

## 5. Components

Reuse these before making new ones.

| Component | Where | Notes |
|-----------|-------|-------|
| `Button` | `components/ui.tsx` | Pill, wash hover. Variants: primary (dark brown), secondary, light, ghost. `size="lg"` for heroes. |
| `Card` | `components/ui.tsx` | Tones: gray, purple, orange, sand, white. Rounded 8px, `p-4 sm:p-6`. |
| `Select` | `components/ui.tsx` | Custom accessible dropdown. Never a native `<select>`. |
| `Accordion` | `components/ui.tsx` | FAQs, paired with FAQPage JSON-LD. Big: 21px questions, 18px answers (explicit px, the scale is compact), roomy padding, a white round + that turns into ×. Opens smoothly: `.acc::details-content` height + answer fade/lift, no JS. |
| Cookie banner | `root.tsx` (`CookieBanner`) | Bottom-left white card, Accept (dark) / Decline (paper). Choice in `localStorage.consent`. Google Tag Manager (GTM-W9G27BBS) loads in `root.tsx` with Consent Mode v2: all storage denied by default, `analytics_storage` granted on Accept; ads stay denied. CSP in `workers/app.ts` allows the Google hosts. `track()` pushes to `dataLayer` only on "yes". |
| `Callout`, `Chip`, `CodeBlock`, `ComparisonTable` | `components/ui.tsx` | |
| `Eyebrow` | `components/bits.tsx` | Small tinted pill with a dot above a title. |
| `Section` | `components/bits.tsx` | Eyebrow + title + lead + content. |
| `LogoStrip` | `components/bits.tsx` | Grayscale logos that turn to colour on hover. |
| `RibbonArt`, `Rail` | `components/bits.tsx` | The home ribbon. |
| `NoFeeSection`, `StatTrio`, `LearnRow`, `MeetPanel` | `components/bits.tsx` | Home sections. |
| `Heading`, `Price`, `Logo` | `components/compare-ui.tsx` | Compare and feature pages. |
| `OrderFlow`, `IsoPages`, `RibbonGrid` | `routes/features.tsx` | Move them to `bits.tsx` when a second page needs one. |

### Buttons

- Pill shaped (Symmetry and Ghost style).
- A "wash" hover: a fill grows in from `::before`.
- Sizes: 44px tall (48px for `lg`) on desktop, 40px on mobile.
- Variants:
  - `btn-dark`: brown
  - `btn-quiet`: light grey, washes to brown
  - `btn-paper`: white with a hairline
  - `btn-light`: white, for dark backgrounds
  - `btn-ghost`: outline, for dark backgrounds

### Comparison tables

Side-by-side numbers go in a real table:

- White background, 1px `line` borders between every row and column, rounded outer corners.
- A tinted header row. Every column, ours included, is white; each column header shows that brand's logo next to its name.
- A bold total row.

Headline results, such as savings, sit beside the table on the right, not under one of the columns. They go on white cards with a hairline border, not tinted ones, and the saved amounts are green (`#15803d`). Green is used only for money saved, nowhere else.

### Plan cards

- Each plan above Starter opens with "Everything in <previous plan>, plus:" and lists only what it adds.
- Never repeat a feature the plan before already has.

### Sliders

On the marketing site, every range slider uses `.logo-range` (`app.css`):

- The handle is the Enterprised logo in a 40px white circle with a soft shadow.
- The track is 8px, filled in brand brown up to the handle. Set `--p` (0–100) inline.
- Keyboard focus shows a brown ring.

This is for the website only, not the app dashboard.

### Cards

- Tinted, rounded, no border.
- A small piece of product UI inside a card (an order, a payment, a label) sits on a white inner panel with a soft shadow, under a small step label with a numbered coloured dot.

## 6. The ribbon

Our signature element: four parallel stripes in brown, orange, purple and lilac, inspired by Loops.

- **Home:**
  - The ribbon runs down the right edge, crosses to the left, and merges into the footer.
  - It wraps the footer's bottom-left corner. That corner is filled with the last ribbon colour (lilac).
  - The footer gets matching ring outlines.
- **Mobile:** the ribbon is shown, just thinner.
- **Features page:**
  - The ribbon threads through the card grid: along each row, down at alternating ends.
  - It is faint (40% opacity) behind the cards and full colour once it leaves the last card.
  - It then snakes and ends in a white circle holding the logo. The circle shows the logo only, no name, and is large (64–80px).
- **How it's drawn:** one path stroked four times, widest first, so the stripes stay parallel round corners. Corners are rounded. For anything that follows a layout, measure the rendered elements so it works at every breakpoint.
- **Order-flow cards:** the ribbon also runs behind the cards like a conveyor.
- **Ending a page:** a page can end with the big landing-page ribbon above the footer.
  - It runs down the right edge, behind a closing call-to-action panel, and down the left into the footer.
  - It starts mid-page, so it fades in from above (`ribbon-zone ribbon-fade` with `RibbonArt`).
  - Add the page's path to the ribbon-footer check in `components/layout.tsx`.
- **Footer and ribbon palettes per page.** The footer doesn't have to be brown. Each ribbon page picks a palette: the innermost stripe is the footer colour and the other three stripes change to match. Set it in `RIBBON_PAGES` (`components/layout.tsx`); the colours are in `app.css` (`--rib-1`…`--rib-4`, on `<body data-palette>`).

  | Palette | Used on | Footer | Stripes, inner to outer | Footer text |
  |---|---|---|---|---|
  | brown | home | brown | brown, orange, purple, lilac | white |
  | orange | /features | orange | orange, brown, purple, lilac | white |
  | lilac | /pricing | lilac | lilac, orange, purple, brown | dark ink, dark buttons |
  | purple | /templates | purple | purple, orange, brown, lilac | white |

  **Only the four ribbon colours, ever.** A page's palette swaps the footer colour with one of the stripes (e.g. pricing: lilac becomes the footer and brown moves into lilac's place in the ribbon). Never add a colour; cyan was tried and rejected. On a light footer (lilac) the text and buttons switch to dark: `--fg` in `app.css`, `LIGHT_FOOTER` in `layout.tsx`.
- **Page endings:** use `RibbonEnd` (`components/bits.tsx`): the big ribbon fades in down the right edge, passes behind a closing panel with a short title, line and two buttons, and runs into the footer.
- **Payment methods:** show the real, official SVG logos in `public/logos/`, not the words. Crop wordmarks and taglines off (UPI without "Unified Payments Interface", Mastercard as just the two circles) and show only a few, so small tiles stay minimal.

## 7. Illustrations

- **Style:** line art and mini product UI. No stock photos, 3D blobs or icon tiles.
- **Isometric store pages** (Medusa starters style):
  - True isometric angle (`rotateX(54.7deg) rotateZ(45deg)`).
  - Three pages stacked up and to the right, front page lower left.
  - Each page lifts and fills with a logo colour in turn: orange, purple, brown.
  - Our logo sits in each page's header.
  - Line colour `#d4d4d8` when idle.
- **Exploded isometric store** (themes page): same angle and line style, three floating layers joined by dashed corner posts: checkout at the bottom, your products in the middle, the theme on top. The top layer cross-fades between theme looks (Enterprised, Kraft, Noir) every 3s and the layers bob gently. Small uppercase muted labels name each layer.
- **Don't repeat one visual everywhere.** Animated isometric windows on every page felt basic. Give each page its own visual that shows that page's idea. Use the ribbon, the logo and real numbers, not another set of windows.
- **Order meter** (pricing):
  - A small card beside the title showing a live month of orders.
  - It's a moving snake: the logo, in a white circle, is the head of a fixed-length ribbon body (30% of the track).
  - The body slides along a faint snaking track (three rows with rounded U-turns) from Free to 20,000 orders, its tail following behind.
  - The head stops exactly at the end of the track at 20,000. The tail then slides in to meet it while the count keeps climbing, reaching 50,000 just as the last of the ribbon disappears. Nothing appears to move backwards. Then it pauses, fades and restarts.
  - The order count, plan and price update as it goes, and a legend under it bolds the current plan.
- **Snake leaves the card** (pricing, desktop):
  - After the meter reaches 50,000, the logo fades out of the meter card. A free snake (no track behind it) then weaves through the plan cards: down the left of Free, along the gap under the row, up between Free and Starter, over the top, down between Starter and Growth, and so on, exiting beyond Scale.
  - Its body runs behind the cards and shows in the gaps, while the logo rides on top of the cards.
  - The path is measured from the rendered cards. Then the meter loops.
  - Sizing: the ribbon is 24px wide, so the plan cards have 32px gaps and 56px of space above and below on desktop. The trip takes 14s; anything faster feels rushed.
- **Smooth, 60fps animation:**
  - Use CSS animations, or one `requestAnimationFrame` loop that writes transforms and attributes straight to the DOM.
  - Never re-render React every frame, and never use a `setInterval` for motion.
  - Draw a path filling up with `stroke-dasharray` and `stroke-dashoffset` in the path's real length. `pathLength={1}` breaks on curves, and the fill drifts away from whatever is following the path.
  - Anything that counts up should use one smooth curve from start to end (constant speed, steady growth), never a different formula per section, or it visibly speeds up at the boundaries.
- **Plan cards never move.** No lift, ring or highlight driven by an animation.
- **Example data:** Indian and plausible (₹, pincodes, UPI, Delhivery, Bengaluru). Always captioned as an example.
- **Partner logos:** grayscale until hover.
- **NAS drive:** no name on its lid ("Backend" was tried and removed); six bays, the last one empty. An orange drive, "New B2B project", lies flat on the floor to its right (not floating upright). After about 4s, or on a click or a drag to the bay, it stands up and flies into the empty bay; click it to take it out again.
- **Agent keys:** three small keys (Claude, Codex, Grok) on the floor beside the NAS, drawn like it, each a cap sunk into a shell (no line along the cap's bottom), cabled from the shell into the side of the drive. A press sends a shock up the cable; keys never scroll the page or navigate. Labels lie flat like the drive labels: no extruded 3D text or logos (rejected).
- **Right and front of the drive:** Stripe and Cashfree are two separate keys on the right, cabled into the front; a press sends a shock up the cable with a sound: a mechanical-keyboard click only (a plain clack was rejected as fake, and an electric zap after it as too much) (every key; sound only ever on a press). The domains (graycup.com, graycup.in, graythrift.com) are flat name plates, not buttons, cabled into the middle of the front.
- **Headline letters:** keep their places but start with their points jumbled, unreadable, and pull into shape in 0.45s as soon as any part of the headline shows (4s, 2s and 0.9s were too slow; moving whole letters about was rejected). A letter can be picked up by its fill and put anywhere (it stays visible over the sections below, never clipped); its points still reshape it. Reset replays the settle.
- **Home order:** the agent stack is the hero (the NAS drive, then the headline letters, no other copy: the sentence, five-row list and drag hints were removed), then the set-up-with-your-agent panel, then the "Reactive Agentic Platform" heading (still the H1) with its buttons and prompt band.
- **Agent stack** (home): a white band (dark and orange versions were rejected) with no background grid (removed by the owner); chosen over a solid orange band. Each headline letter is a solid colour, drawn as font outlines with anchor points the visitor can drag (Reset puts them back). The agent stack has its own bright set, from a reference the owner liked: purple `#5b1cf0`, green `#3fd06b`, cyan `#3cc4ee`, yellow `#f2b522`, pink `#ee3a78` (the one exception to the ribbon colours). Drawers are tinted, patterned, with a dot on each corner, and take turns sliding out on a 10s loop. The home page shows the same five parts twice, in separate places and never behind a switch: as a NAS drive with upright bays above the headline, and as the drawer cabinet in the Claude and Codex section.
- **Not draggable:** no image or logo can be dragged anywhere on the site (`app.css` + a `dragstart` guard in `root.tsx`).
- **Not selectable:** illustrations and decorative mock-ups use `select-none` (and `pointer-events-none` when nothing in them is clickable), so text and logos inside them can't be highlighted or dragged.
- **SVG first, for sharpness.**
  - Logos, icons and illustrations are always SVG, kept in `public/logos/` and `public/frameworks/`, or drawn in code with HTML, CSS or inline SVG.
  - Use the brand's official SVG. Check a downloaded SVG has no scripts or external links before adding it.
  - Use raster images only for real screenshots and photos, such as theme previews.

## 7b. Blog articles and integration pages

### Articles

- **Reading text:** 19px on desktop and 16px on mobile, line height 1.75, headings at 32px.
- **Cover image:** every post gets one, drawn in code by `PostCover`:
  - a tint and a ribbon snake picked from the slug
  - a topic label and the reading time
  - the logo in a white circle
  - the ribbon draws itself in once on load.
- **Page furniture:**
  - The reading-progress ribbon runs along the top.
  - "On this page" and a sign-up card sit in a sticky sidebar.
  - A sign-up block is placed automatically before the third section.
  - A closing call-to-action, then three related guides.
- **Calls to action are buttons, not links.** A line made only of links becomes a button row; the first button is dark and the rest outlined. End every article with one.
- **Embeds:** use `<div data-embed="calculator|cta|plans|discord"></div>`. Cost-related articles get the live calculator.
- **FAQs:** every article ends with "## Frequently asked questions", using `###` for each question. It becomes FAQPage markup automatically.

### Integrations

- **Directory:** Ghost style. Three columns of large cards: a logo panel, then name, category and one line. The hover lift is 60fps (transform only, with the shadow on a pseudo-element).
- **Each integration has its own page:**
  - The two logos together, "X + Enterprised".
  - A white card holding the breadcrumb, the lead, "What it does", numbered setup steps, button row and questions.
  - A sidebar with "On this page" and "You might also like".
- **Not built yet:** these say "Coming soon: here's how it will work" and use a "Get notified on Discord" button.

## 7c. Share image (Open Graph)

- One card for every page: `public/og.png` (1200×630), set in `root.tsx`.
- White, logo + name top left, the home headline in three lines, a muted line, the domain at the bottom. The four-stripe ribbon comes down the right edge, turns and ends in the logo in a white circle.
- Edit `scripts/og.html`, then run `scripts/og.sh` (headless Chrome) to re-render. Don't hand-edit the PNG.

## 8. Motion

- Slow and looping: about 3s per step, 9s per cycle.
- No bouncing, no parallax.
- Every animation stops under `prefers-reduced-motion`.
- Rotating words in the hero (Razorpay, Cashfree, PayU) are fine. Keep it to one moving thing per screen.

## 8b. Store themes

- **Every theme page on a preview site** carries the preview bar (which theme, About this theme, All themes, Pricing, Start free). No arrow on its button.
- **Every theme** has product reviews with a form anyone can use, a cart sidebar and a cart page, and About, Refunds and cancellation, Privacy and Terms pages.
- **Option buttons** (sizes) show a price only when the prices differ.
- **Choices** that don't change the price, such as grind size, are offered on the product page.
- **Themes gallery:** "Request theme" button above the grid, on the right, opening a dialog.

## 9. Removed, and we don't want them back

- The ↗ up-right arrow icon (lucide `ArrowUpRight`), anywhere: website, docs, app and themes. Links and buttons that leave the page are text only.
- Floating chips and dots around the hero.
- Icon tiles above card titles. The one exception is the home product grid.
- "Most popular" badges on plans.
- A 0% fee chip on every plan. There's a dedicated no-fee section instead.
- A "2 months free" yearly toggle.
- Native `<select>` dropdowns.
- Unneeded borders, boxes inside boxes, and sections that repeat what another page covers.
- On home: the themes, pricing teaser, GST, data, switching and integrations sections. They have their own pages.

## 10. Words

- Plain Indian English. ₹ with Indian grouping (₹1,49,999).
- **Never invent** testimonials, counts or claims. Describe only what the app does today. Mark anything unconfirmed, such as `[CONFIRM]`.
- **Never say we hold customer money.** Payments go straight to the seller's own Razorpay or Cashfree account.
- Say "Works with", not "partner".
- **Page titles:**
  - Use " | " as the separator, never dashes.
  - Use the words people search for, and say Enterprised is an online store builder where it fits.
  - Example: `Online store features: SEO, payments, shipping and more | Enterprised`.
  - Short one-word titles aren't worth it.
- **How we charge, in one message, everywhere:** we charge **per order**, never a percentage of the order value or amount. A ₹200 order and a ₹20,000 order cost the same.
  - Say "priced per order", "charged per order, never a % of your sales", or "0% of the order value".
  - Never say "nothing per order", "no fee per order" or "flat monthly price": they're no longer true, because plans are bundles of orders.
  - In any comparison, add a "How you're charged" row (Shopify: plan + % of each sale; us: per order, not order value), plus a line saying we don't charge by order value.
- **Competitor comparisons** (`/alternatives`, `/vs/:slug`, data in `content/competitors.ts`):
  - **Facts:** only what the competitor's own site says, with the date it was checked. Anything unconfirmed says "Check their site"; never guess.
  - **Fairness:** a calculator is shown only when their prices are verified. When their fee includes payment processing (Instamojo), add the gateway fee to our side.
  - **Honesty:** every vs page says when the competitor is the better fit.
- **Write for search: SEO and keywords come first.** Every page and article targets keywords people actually search for.
  1. **Pick the keyword cluster first**, from `seo/keyword-stats-*.csv` (Google Keyword Planner export; UTF-16, tab separated). Use the latest file and favour high monthly searches and low competition. Note the cluster in the article's first lines of work, not in the copy.
  2. **Put the main keyword in:**
     - the title (`<title>` and H1)
     - the meta description
     - the URL slug
     - the first paragraph
     - at least one H2

     Work close variants in naturally ("ecommerce website builder", "online store builder", "e-commerce site builder"). Never stuff keywords.
  3. **Answer the search intent first:** the general answer, then how Enterprised does it, linking the matching feature, pricing or integration page.
  4. **Interlink:**
     - link 2+ related articles and 1+ feature or integration page in the body
     - check older articles that should link to the new one
  5. **End with:**
     - a button row (sign up, plus a related page)
     - "## Frequently asked questions", with 3 or more questions people actually ask
  6. **Facts:** India-first: ₹, UPI, COD, GST. Only verified facts and dated competitor prices (see Competitor comparisons).
  7. **After publishing:** the sitemap and `llms.txt` update themselves. Resubmit the sitemap in Search Console and add the date of any new keyword export to `seo/`.
- **Keep the home page light.** Detail lives on the feature, docs, blog, compare and about pages.
- **Articles:** answer the searcher's question in general first, then end with how Enterprised does it, linking the matching feature page.
