# Design System for Carmina's Curry

> This site uses the **saladify** template (audited from
> https://saladify.framer.website/ on 2026-04-30 — see
> `_strique-feature/templates/saladify/DESIGN.md` for the source).
> All visual tokens are inherited from the template. Content is custom
> to Carmina's Curry.

## 1. Visual Theme & Atmosphere

Carmina's Curry is a small Goan family kitchen in Margao serving slow-cooked curries to working people. The site translates the saladify "farmers'-market poster brought online" energy into a south-Indian register: cream-peach canvas (`#fff2e6`) instead of sterile white, multi-color brand palette painted onto whole sections, chunky display headlines paired against a modern grotesque body.

The atmosphere is **kinetic-calm** — entry reveals are gentle 16px-rise fades, the hero photograph drifts at ~0.85x scroll speed, and pill buttons only lift 1.02x on hover. There are no continuous tickers competing for attention except the deliberate "today's menu" marquee strip below the hero, which leans into the chalkboard-A-frame energy the brand wants. Photography is the primary visual anchor of every section above the footer. Color is the secondary anchor — entire sections turn lime, pink, yellow, or saffron rather than relying on accent dots.

## 2. Color Palette

### Canvas
- **Cream** `#fff2e6` — primary canvas, never pure white
- **Paper** `#ffffff` — card surface on top of cream
- **Cream-deep** `#f1f2de` — warm secondary canvas

### Text
- **Ink** `#000000` — primary headings, body
- **Ink-soft** `#221e1b` — secondary body
- **Mute** `#767676` — meta, helper text
- **Rule** `#d3d2d1` — hairline border

### Brand palette (used as full-section blocks, chips, illustration)
- **Saffron** `#fc612d` — primary accent, "MOST ORDERED" energy, sticker
- **Forest** `#123a14` — deep, contrast, footer + ingredients section
- **Lime** `#dbf786` — fresh, "how it works", thank-you
- **Grass** `#9bca3f` — herbs/produce, secondary green
- **Yellow** `#ffde18` — sunny, FAQ, "menu"
- **Pink** `#ef98c1` — sweet, testimonials, dessert, press quote
- **Sky** `#98d1f9` — cool, drinks, calm
- **Cream-deep** `#f1f2de` — gentle warm beige

> Saladify rule preserved: brand colors are **section backgrounds**, not accent dots.

## 3. Typography (brand fonts)

The site uses three custom fonts, hosted as `@font-face` declarations from `/public/fonts/` (the brand assets) plus Google Fonts CDN for the body.

- **Display** — **Cabinest Regular** (`/fonts/Cabinest-Regular.otf`). Decorative serif with curly flourishes — same family as the wordmark logo. Used for every H1, H2, H3, marquee strip, and the year markers in the story timeline. Looks like an old-fashioned grocer's sign or a hand-painted A-frame.
- **Secondary / UI labels** — **Campaign Sans Serif** (`/fonts/CampaignSansSerif.otf`). Used for eyebrows, button labels, sticker text, badges, and any small uppercase tracked treatment. Sans-serif geometric, lets the display + body do the editorial work without fighting them.
- **Body** — **Playfair Display** (Google Fonts CDN, weights 400–900 + italics). High-contrast didone serif. Editorial body register that reads as "small family restaurant with heritage" rather than "fast-casual chain."

### Type scale (clamp-based, mobile → desktop)
| Role | Size | Font |
|---|---|---|
| Hero (h1) | clamp(56px, 9vw, 112px) | Cabinest |
| Section heading (h2) | clamp(40px, 5.6vw, 72px) | Cabinest |
| Sub-heading (h3) | clamp(22px, 3vw, 44px) | Cabinest |
| Card title | 24–32px | Cabinest |
| Pull quote | clamp(32px, 5vw, 64px) | Cabinest |
| Marquee strip | 32px italic | Cabinest italic |
| Body (large) | clamp(17px, 1.5vw, 21px) | Playfair Display 400 |
| Body | 16–18px | Playfair Display 400 |
| Button / sticker | 12–14px uppercase, 0.06–0.16em tracking | Campaign Sans Serif |
| Eyebrow | 12–13px uppercase, 0.18em tracking, 85% opacity | Campaign Sans Serif |

### Type pairing rules
- Cabinest is the **brand voice** — same family as the wordmark. Use it for anything that wants to sound like the brand speaking.
- Playfair Display is the **narrator voice** — body copy, descriptions, paragraph text. Editorial, calm.
- Campaign Sans Serif is the **information voice** — wayfinding, prices, button labels, status badges. Never used for headlines.
- **Don't** mix Cabinest with another decorative serif on the same page. The wordmark logo IS Cabinest, so any second curly serif looks like a competing brand.

## 3a. Wordmark / Logo

The wordmark logo is a Cabinest-derived custom decorative serif drawing of "Carmina's Curry" in two stacked words. Five colour variants live in `/public/Logo-Variations-carminas/` and are mirrored to `/public/logo/` with semantic names:

| Filename | Use case |
|---|---|
| `carminas-forest.png` | **Default** — on cream / paper backgrounds, including nav |
| `carminas-cream.png` | On dark backgrounds — footer (forest), forest sections |
| `carminas-saffron.png` | Optional alternative on cream — when a saffron pop is wanted |
| `carminas-charcoal.png` | Soft alternative to forest on cream |
| `carminas-black.png` | High-contrast / press / black-and-white renders |

Logo currently used at:
- **Nav** — `carminas-forest.png` at 168×56px on cream
- **Footer** — `carminas-cream.png` at 240×90px on forest

Never recreate the wordmark in live HTML / CSS — it's a finished mark, always used as an image with `next/image`.

## 4. Component Stylings

### Buttons (all pill, 100px radius)
- **Primary** — black fill, cream text
- **Ghost** — transparent, black border, inverts on hover
- **Yellow / Lime / Saffron / Forest** — full-bleed colored fills used on contrasting section backgrounds

### Cards
- 24px border-radius
- White on cream (or cream on a colored section)
- 1px rule-color border
- No drop shadows (depth comes from contrast)
- Hover: subtle 1.02x lift on interactive cards only

### Chips / tags
- 50px radius for tags, 100px for buttons
- Small (12–13px) bold uppercase tracked

### Spice meter
- 1–3 saffron flame icons next to dish names ("none" hides the meter)

## 5. Layout Principles

### Container
- Max width `1320px` for full sections, `1200px` default, `1024px` for narrow editorial
- Horizontal padding scales: `20px → 28px → 40px`

### Vertical rhythm
- Section padding: 96px / 128px / 144px / 160px (sm/md/lg/xl)
- Grid gaps: 16px (chips), 24px (cards), 40–80px (between major elements)

## 6. Motion language

**Tier: kinetic-calm.** Lenis smooth-scroll baseline, no hard scroll-jacking.

- **AnimatedHeadline** — word-by-word reveal on hero h1 (110% → 0 stagger 60ms)
- **FadeIn** — 16px rise + opacity, 700ms ease-out-soft, triggered on `useInView({ once: true, margin: "-10% 0px" })`
- **Stagger via CSS** — `.animate-fade-in-up` with per-card `animation-delay` to avoid 12-intersection-observer perf hit
- **Marquee** — CSS `@keyframes marquee 40s linear infinite`, pauses on hover
- **Hero parallax** — Motion `useScroll` + `useTransform` 0–12% Y, only on hero image
- **FAQ accordion** — Motion `layout` + `AnimatePresence` for height
- **prefers-reduced-motion** — global override in globals.css

## 7. Do's and Don'ts

### Do
- Open every page on cream `#fff2e6`, not white
- Use **Cabinest** for every display headline; reserve Playfair Display for body
- Block color in **whole sections** (lime "how it works", pink testimonial, etc.) not as decorative chips
- Use 100px-radius pill buttons (Campaign Sans Serif uppercase 13px); 50px for chips; 24px for cards
- Anchor every section above the footer with at least one image (food, person, or place)
- Keep a single saffron sticker as a pop-out moment; don't add a second one per page
- Always use the wordmark image, never typed-in "Carmina's Curry" in Cabinest text

### Don't
- Don't introduce drop shadows beyond Saladify's near-flat default
- Don't switch the canvas to white — it kills the warmth
- Don't use accent colors as text (they're for backgrounds, chips, illustration)
- Don't tighten layouts to SaaS density — section padding is 96–160px
- Don't write copy in luxury / foodie register (see `seo-content-writing.md` audit)
- Don't pair Cabinest with another decorative serif — it competes with the logo
- Don't use Playfair Display for headings — it's reserved for body text

## 8. Responsive Behavior

- **Mobile** (<768px) — stack columns, sticky bottom bar (Call / Menu / Visit), hamburger nav opens full-screen
- **Tablet** (768–1024px) — 2-column grids, full nav visible
- **Desktop** (1024px+) — 3- and 4-column grids, parallax on hero image

## 9. Agent Prompt Guide

### Quick brand reference
- **Voice**: trusted Goan aunty, working people, no-frills. Use: slow-cooked, fuel, real food, eat well. Avoid: luxury, gourmet, curated, artisanal, indulgent, vibes, aesthetic, foodie, hidden gem, elevated, symphony of spices.
- **Audience**: rickshaw drivers, schoolteachers, office crowd, NRIs visiting home — anyone who wants real Goan food on a working day, not a tourist meal.
- **Tone discipline**: short sentences, plainspoken, occasionally cheeky ("Not for first dates" on the xacuti, "Don't argue with us. It needs the time" on Sunday-only sorpotel).

### Example component prompts
- "Build a hero on cream `#fff2e6` with an 88–112px Passion One headline ('Hot food for hungry people.'), a Bricolage 18–21px subhead about working-people food, a black pill primary CTA + ghost secondary, and a 4:5 photograph card on the right with a saffron 144px circular sticker overlapping the bottom-left."
- "Build a 3-card 'How It Works' section on a full-bleed lime `#dbf786` background, with cream cards, saffron 56px display step numbers, Passion One titles, and 4 numbered steps on desktop / stacked on mobile."
- "Build a testimonials section with 3 card variants — pink, yellow, sky — each with a circular avatar, Bricolage 17px quote, and small role line. No motion beyond per-card stagger."

### Iteration rules
1. Every page opens on cream — colored section blocks come BELOW the hero, not as the hero canvas
2. Saffron is the "look at this" colour — use it for the sticker, primary CTA, and one accent per page
3. Forest-green is the "trust + dignity" colour — used for the ingredients section and the footer
4. Pink and yellow are softer voices — use for testimonials, "what we like", FAQ
5. Photography is anchor; vector illustration is secondary
6. Every page ends with a `FinalCta` on a colored section + forest footer

### Pages built
- `/` — Home (10 sections)
- `/menu` — full menu with 6 colored categories
- `/about` — 4-person team + values + press quote
- `/story` — 5-chapter timeline + ingredients sourcing
- `/contact` — info cards + form + FAQ
- `/thank-you` — post-form confirmation
