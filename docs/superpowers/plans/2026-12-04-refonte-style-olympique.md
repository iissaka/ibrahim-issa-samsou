# Refonte « Officiel et olympique » — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the whole referee site in the validated direction A (cream / navy / gold, serif titles) without changing structure, i18n keys or behaviour.

**Architecture:** Static site (index.html + css/style.css + js/i18n.js + js/main.js). `css/style.css` is rewritten in full, organised by section; `index.html` gets only SVG icons and small layout wrappers; JS untouched except the reveal-selector list in `main.js`.

**Tech Stack:** HTML, CSS, vanilla JS. Google Fonts: Playfair Display (500, 700), Inter (400, 500, 600), Noto Kufi Arabic (400, 600, 700).

**Spec:** `docs/superpowers/specs/2026-12-04-refonte-style-olympique-design.md`

## Global Constraints

- Palette tokens in `:root`: `--cream: #f7f6f2`, `--cream-2: #efece4`, `--navy: #0b1f3a`, `--navy-2: #13294a`, `--gold: #8a6d3b`, `--gold-light: #c9a96a` (gold on navy only), `--text: #1c2433`, `--muted: #55617a`, `--rule: #d9d4c7`. Keep `--red: #d7263d` and `--blue: #1b4fd8` for the logo dots only.
- Titles (h1, h2, h3, stat numbers, logo): `"Playfair Display", Georgia, serif`. Body: Inter. Arabic: Noto Kufi Arabic for all text including titles, `letter-spacing: 0`.
- Radius ≤ 4px (photos 2px, buttons 0). Fine 1px rules in `--rule`.
- No `data-i18n` / `data-i18n-html` key may be added, removed or renamed. No new visible text that would need translation.
- No emoji left in index.html. Icons are inline SVG, `stroke="currentColor"`, `stroke-width="1.5"`, `fill="none"`, 24×24 viewBox, `aria-hidden="true"`.
- All text contrast WCAG AA (4.5:1 body, 3:1 large titles).
- Animations: reveal only (opacity + 16px translate, .7s); all disabled under `prefers-reduced-motion`.

## Review Focus

1. Arabic (RTL): layout mirrored correctly — hero médaillon, timeline line, values borders, contact icons sit on the right; no Latin letter-spacing on Arabic text.
2. Mobile ≤ 1024px: hamburger menu opens on navy background, links and language switcher readable; hero photo not cropped off-screen.
3. Hausa/English longer strings: stats labels and nav don't overflow or wrap badly at 1280px.
4. Competition filter hides/shows cards and the grid has no gaps; `.card--todo` still visibly provisional.
5. Lightbox opens/closes (click, Escape) and the nav stays above content but below the lightbox.

Verification for every task = screenshots with headless Chrome (no test framework exists):

```bash
cd "/c/Users/iissa/Desktop/Page Web Arbitre Mara"
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
OUT="C:/Users/iissa/AppData/Local/Temp/claude/s/446950783671/scratchpad"
URL="file:///C:/Users/iissa/Desktop/Page%20Web%20Arbitre%20Mara/index.html"
"$CH" --headless=new --hide-scrollbars --window-size=1440,6000 --screenshot="$OUT/desk.png" "$URL"
"$CH" --headless=new --hide-scrollbars --window-size=390,9000 --screenshot="$OUT/mob.png" "$URL"
"$CH" --headless=new --hide-scrollbars --lang=ar --window-size=1440,6000 --screenshot="$OUT/ar.png" "$URL"
```
Then Read each PNG and check the task's expected result. (Reveal elements may be invisible in a static screenshot; for screenshots, temporarily check with `.reveal{opacity:1}` or rely on the `is-visible` fallback added in Task 4.)

---

### Task 1: Foundations, navigation, hero, stats band

**Files:**
- Modify: `css/style.css` (rewrite: tokens, reset, typography, buttons, nav, hero, stats, lang switcher)
- Modify: `index.html:12` (font link), hero block `index.html:44-64`, stats `index.html:67-74`

**Interfaces:**
- Produces: CSS tokens above; classes `.btn`, `.btn--ghost` (navy outline on cream), `.btn--small`, `.eyebrow` (gold, uppercase, 3px tracking), `.section`, `.section--dark` (navy bg, cream text), `.section--light` (`--cream-2`), `.container` (unchanged width).

- [ ] **Step 1:** Replace the Google Fonts link with Playfair Display 500;700 + Inter 400;500;600 + Noto Kufi Arabic 400;600;700.
- [ ] **Step 2:** Nav: transparent over a cream hero with navy text; `.is-scrolled` → `rgba(247,246,242,.94)` + blur + 1px bottom rule. Logo text navy, Playfair. Language switcher: outlined pill in `--rule`, active = navy bg / cream text. Contact `.btn--small` navy. Mobile panel (≤1024px) navy with cream links.
- [ ] **Step 3:** Hero = mockup A: cream background, no red/blue gradients (delete `.hero__split` markup and CSS). Grid 1.1fr / 1fr, photo column full-height on desktop (photo flush to the right edge, `object-position: 72% center`). h1 Playfair 700, `clamp(3rem, 6.5vw, 5.5rem)`, navy, normal case; the `<span>` second line same size, not faded. Lead in `--muted`. CTA: navy `.btn` + `.btn--ghost`. `.badge-ir` restyled as white seal overlapping the photo's left edge: gold 3px top border, "IR" in Playfair, no red.
- [ ] **Step 4:** Stats band directly under hero: cream-2 background, 4 columns separated by 1px vertical rules, numbers Playfair navy, labels `--muted` small. No red background.
- [ ] **Step 5:** Verify with the screenshot commands: hero matches mockup A (cream, navy serif name, photo right, gold-topped seal), stats band calm with rules; mobile shows stacked hero, menu button visible.

### Task 2: About, timeline, competitions

**Files:**
- Modify: `css/style.css` (about, values, langs chips, timeline, filters, cards)
- Modify: `index.html` only if a wrapper is needed; no text changes.

**Interfaces:**
- Consumes: tokens and `.section*` from Task 1.

- [ ] **Step 1:** About: h2 Playfair normal case (h2 globally: no `text-transform`, `clamp(2rem, 3.6vw, 2.9rem)`, weight 500). Photo 2px radius with a thin gold offset frame (pseudo-element 12px offset, 1px `--gold`). Values: no colored left bars; each a row with a gold numeral (01, 02, 03 via CSS counter) and a top rule. Language chips: 1px `--rule` border, square-ish (2px radius).
- [ ] **Step 2:** Timeline on navy (`.section--dark`): line 1px `--gold-light`, dots 9px cream ring, last dot filled gold; years in `--gold-light` Inter 600 tracking 2px; descriptions cream at .75 opacity. RTL mirror kept.
- [ ] **Step 3:** Filters: text buttons with 1px rule, active = navy fill. Cards: white, 1px `--rule`, 2px radius, hover lifts 3px with soft shadow; tags uppercase small gold text with no pill background (`.tag--blue` → navy, `.tag--grey` → muted). `.card--featured`: navy bg, cream text, tag `--gold-light`. `.card--todo`: dashed rule, .6 opacity.
- [ ] **Step 4:** Verify via screenshots (desktop + ar): about/timeline/cards read as one calm system; filter click still works (open index.html in Chrome, click "Continentales" → only Bamako card visible).

### Task 3: Qualifications icons, gallery, contact, footer

**Files:**
- Modify: `index.html:142-146` (replace 5 emoji `.qual__icon` contents with SVG), `index.html:183-188` (contact list emojis → SVG, wrap each in `<span class="ico">`)
- Modify: `css/style.css` (quals, gallery, lightbox, contact, form, footer)

**Interfaces:**
- Consumes: tokens from Task 1. Produces `.ico` (20px inline SVG holder, gold).

- [ ] **Step 1:** SVG icons (stroke style from Global Constraints): quals → olympic medal (ribbon + circle), globe, accessibility/wheelchair figure, crossed foils, belt knot; contact → envelope, phone, map pin, Facebook "f" (filled path allowed for the logo).
- [ ] **Step 2:** Quals on cream-2: cards white, 1px rule, gold icon in a 48px circle with 1px gold border, no colored top bars.
- [ ] **Step 3:** Gallery: 2px radius, 4px gap→ 12px, captions in cream on navy gradient; hover scale 1.04. Lightbox navy at .95, close button cream, z-index above nav.
- [ ] **Step 4:** Contact on navy: links underlined with `--gold-light`; form panel `--navy-2`, inputs 2px radius, 1px `rgba(247,246,242,.18)` border, focus ring 2px `--gold-light`; submit button gold-light bg with navy text. Footer `#081629`, cream .6 text, 1px top rule.
- [ ] **Step 5:** Verify: `grep -P "[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]" index.html` returns nothing; screenshots show icons, gallery, contact correctly in fr and ar.

### Task 4: RTL, responsive and motion pass

**Files:**
- Modify: `css/style.css` (RTL block, media queries, reveal)
- Modify: `js/main.js:35` (reveal selector list: add `.qual, .stat, .about__img`; keep existing)

- [ ] **Step 1:** RTL block: every Task 1–3 rule that uses left/right (seal position, gold frame offset, timeline, contact icons) mirrored; Arabic font on h1/h2/h3/logo/stat numbers too (Playfair has no Arabic glyphs).
- [ ] **Step 2:** Breakpoints 1024 / 900 / 760 / 480: hero stacks with photo first at 4/5 ratio max 420px; stats 2×2 then 1 column; about, contact one column; gallery 2 then 1 column.
- [ ] **Step 3:** Reveal: `.reveal{opacity:0;transform:translateY(16px);transition:.7s}`; reduced-motion disables; add a no-JS-safe fallback: `.reveal` only applied when JS runs (already the case).
- [ ] **Step 4:** Verify all three screenshots plus a 768px one; walk through Review Focus items 1–5 and fix anything found.
