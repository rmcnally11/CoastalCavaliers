---
version: alpha
name: Coastal Cavaliers
description: A paper notice at the harbormaster's window — oyster sheet, navy ink, a Gulf Sunrise footer — for a boat provisioning club that is not open yet.
colors:
  primary: "#082952"
  on-primary: "#F7F5F1"
  shell: "#EEC7BC"
  shell-mid: "#F6E1DA"
  shell-wash: "#FBF3F0"
  on-shell: "#3E4F63"
  on-shell-dim: "#4C5A6F"
  on-shell-gold: "#6B4F19"
  gold: "#8C6A24"
  gold-lt: "#E0CFA4"
  coral: "#B45424"
  coral-dk: "#B0532A"
  oyster: "#F7F5F1"
  panel: "#FFFDF9"
  soft: "#4A5D73"
  mute: "#59677E"
  line: "#E7E3DA"
  line-strong: "#D9D4C8"
  green: "#163867"
  green-lt: "#DCE6F2"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: clamp(40px, 7.2vw, 96px)
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: -0.03em
  display-page:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: clamp(40px, 6.5vw, 84px)
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.03em
  section:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: clamp(34px, 4.6vw, 58px)
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.028em
  quote:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: clamp(30px, 5.2vw, 64px)
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: -0.03em
  price:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0em
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  lede:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  hero-lede:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: clamp(18px, 2.1vw, 22px)
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  kick:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: 10px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0.3em
  soon:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.22em
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: 10.5px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.13em
  button:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.02em
  nav:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: 14.5px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0em
  small:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  tiny:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  field:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: 15.5px
    fontWeight: 400
    lineHeight: normal
    letterSpacing: 0em
  rail:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: 0.01em
rounded:
  control: 2px
  panel: 3px
  segment: 11px
  zip-tile: 12px
  how-tab: 999px
  how-step: 16px
  swatch: 4px
  crest-plate: 9px
spacing:
  gutter: 32px
  gutter-narrow: 20px
  section: 104px
  section-narrow: 64px
  bar: 74px
  kick-gap: 14px
  lede-gap: 22px
motion:
  control:
    duration: 160ms
    delay: 0ms
    timingFunction: ease
  segment:
    duration: 150ms
    delay: 0ms
    timingFunction: ease
  lift:
    duration: 220ms
    delay: 0ms
    timingFunction: ease
  photo:
    duration: 400ms
    delay: 0ms
    timingFunction: ease
  reveal:
    duration: 600ms
    delay: 0ms
    timingFunction: ease
  faq:
    duration: 300ms
    delay: 0ms
    timingFunction: ease
  modal:
    duration: 280ms
    delay: 0ms
    timingFunction: ease
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: 18px 30px
  button-primary-hover:
    backgroundColor: "{colors.green}"
    textColor: "{colors.on-primary}"
  button-line:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: 18px 30px
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: 18px 30px
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
    typography: "{typography.field}"
    rounded: "{rounded.panel}"
    padding: 14px 15px
  wait-card:
    backgroundColor: "{colors.shell-wash}"
    textColor: "{colors.primary}"
    rounded: "{rounded.panel}"
    padding: 44px 42px
  honesty-rail:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.primary}"
    typography: "{typography.rail}"
    padding: 14px 16px
---

# Coastal Cavaliers — design

Tokens above are the values that win in the cascade today. Prose says where they live and where a later rule or an inline block on one page beats the stylesheet. Read this file before touching UI. `sitepkg/` is unpublished and is not this brand.

This file covers the club pages that load `@assets/css/site.css`: `/` (`@index.html`), `/waitlist`, `/apply`, `/makers`, `/marinas`, `/chest`, `/sport`, `/privacy`, `/404`. `/app` (`@app/app.css`) and Waterdog Fuel (`@fuel/fuel.css`) are separate surfaces on the same domain. Leave their sheets alone when the task is the club, and do not restyle either one so the three surfaces "match."

## Overview

Coastal Cavaliers is a members' boat provisioning club that is not open yet. The page is a harbormaster's leave-behind: an oyster sheet (`{colors.oyster}`), navy ink (`{colors.primary}`), gold small caps, and a Gulf Sunrise footer (`{colors.shell}`). It is meant to be read on a phone at the dock and to persuade a boater, a cottage kitchen, or a yard to leave a name. Nothing is for sale. The action on every club page is the waitlist, an application, or a marina request.

The reference object is that one-page notice, plus the club burgee and an empty cooler manifest. Density is editorial: a kick, a Fraunces headline, a short lede, then one unit (a form, a four-step clock, a plan, a zip). Success on the homepage is a person who understands they are not being billed and still leaves a name.

Scope of the first water is Clear Lake, Kemah, and Seabrook on Upper Galveston Bay. The line the site repeats is "We will not name a host marina until the yard has said yes."

## Colors

The palette is navy ink on oyster paper, one sunrise field, one gold for small caps and rules, and a rust for links and the italic half of a headline. Both `{colors.primary}` and `{colors.oyster}` are the same hex as `--ink` and `--bg` in `@assets/css/site.css`. `{colors.on-primary}` is that same oyster hex, used as the label on a navy button.

Gulf Sunrise is `{colors.shell}` (`--shell`). `README.md` calls it the brand colour. It fills the footer, the `.say.shell` quote band, the 3px top rule on `.wait-card`, `.hub-card`, and `.leave-card`, and the swatch next to the empty box. It is a field and a rule. It is not a button fill.

Gold `{colors.gold}` (`--gold`) is kicks, focus, plan rules, and the marina submit button. Pale gold `{colors.gold-lt}` sits on navy (the homepage soon-bar). On the sunrise footer, small type uses `{colors.on-shell-gold}`, `{colors.on-shell}`, and `{colors.on-shell-dim}`. Do not paint `{colors.gold-lt}` on `{colors.shell}`.

Coral `{colors.coral-dk}` is the link color; hover is `{colors.coral}` (`a` in `@assets/css/site.css`). The italic half of a headline (`.hero h1 em`, `.page-hero h1 em`) is `{colors.coral}`.

`{colors.green}` is the custom property `--green`. The hex is a second navy, `#163867`, the same value as `.btn.dark:hover`. `{colors.green-lt}` is the pale blue wash behind a selected segment, an in-area zip, and an active chest filter. The property name says green. The paint is blue. Leave the name in the stylesheet until a deliberate pass renames it.

`{colors.soft}` is ledes and secondary copy. `{colors.mute}` is labels, notes, and zip captions. `{colors.line}` and `{colors.line-strong}` are rules and input borders. `{colors.panel}` is a slightly warmer sheet than the page (`#FFFDF9`), used on the box header (homepage override), trust band, zip tiles, and the honesty rail. `{colors.white}` is inputs, line buttons, and segment faces.

Theme color in each club `<head>` is `#F7F5F1`.

Literals that ship in one place and are not roles to spread:

- `#5E6D85` — `.how-foot` in `@index.html` `#cc-critical`, and `.band-dark .fnote` in `@assets/css/site.css`. The app and fuel sheets use this hex as their `--mute`. The club `--mute` is `{colors.mute}`.
- `#A44B24` — `.tag.limited` ("INAUGURAL DROP") in `@assets/css/site.css`.
- `#FBEDE8` — `.err` wash, with a `{colors.coral}` left rule.
- `#F3EFE6` — `.zipresult.no` wash, gold left rule.
- `#EDEFF2` — default `.item .shot` cloth in `@assets/css/site.css`. Chest shots on `#chest` use `{colors.shell-wash}` instead.
- `#D3C7BD` — founding-burgee cloth in `@assets/css/burgee.css`.
- `rgba(247,245,241,.92)` — sticky header. The mobile drawer is `rgba(247,245,241,.98)`.
- `rgba(8,41,82,.55)` — modal scrim. `rgba(224,207,164,.25)` — soon-bar hairline. `rgba(224,207,164,.42)` — modal plate inset rule.

Do not add a color that is not in this list or in those one-off literals. A new role means a new token in this file in the same change.

## Typography

Two families, loaded from Google Fonts (not self-hosted) on every club page:

`Archivo` roman 400, 500, 600, 700 and italic 400. `Fraunces` optical size 9..144, roman 400, 600, 900 and italic 400, 600. The stylesheet link is the same `css2` URL in each `<head>`. Fallbacks are Georgia for Fraunces and `system-ui` for Archivo.

Fraunces is the voice of the headline, the price, and the quote. Weight in use is 600. Italic 600 is the second line of a headline (`<em>`), in `{colors.coral}`, and the bay label in the waitlist schematic. Archivo is everything functional: body, kicks, buttons, nav, labels, the soon-bar.

- **Display, homepage** `{typography.display}` — `@index.html` `#cc-hero-fix` on `.hero h1`, with `!important`. At `max-width: 520px` that block tightens it to `clamp(34px, 11vw, 48px)`. The second line is italic Fraunces 600 in `{colors.coral}`. `.h1-line` is `display: block; white-space: nowrap`.
- **Display, inner pages** `{typography.display-page}` — `.page-hero h1` in `@assets/css/site.css`. `@makers.html` repeats the same clamp with `!important`. Under 640px, `.hero h1, .page-hero h1` become `clamp(34px, 10vw, 48px)` at line-height 1.05.
- **Section** `{typography.section}` — `.sec-head h2`. Headings also carry the later `h1, h2, h3 { letter-spacing: -0.028em }` rule. Homepage `#box` and `#chest` headings are smaller clamps written in `#cc-hero-fix` (`clamp(26px, 3.2vw, 38px)` and `clamp(24px, 2.8vw, 34px)`).
- **Quote** `{typography.quote}` — `.say q`. On the homepage, `#cc-hero-fix` sets `.say.shell q` to `clamp(24px, 3.6vw, 42px)`.
- **Price** `{typography.price}` — the later `.plan .price` rule. An earlier rule in the same file says 42px. 36px wins.
- **Body** `{typography.body}` — `body` in `@assets/css/site.css`. Measure for a lede is `max-width: 56ch` (`.lede`). The homepage hero lede is `max-width: 48ch` (`#cc-hero-fix`). `.prose-page` is `max-width: 62ch`.
- **Lede** `{typography.lede}` — `.lede`, color `{colors.soft}`. Hero and page-hero ledes use `{typography.hero-lede}` and the same soft color.
- **Kick** `{typography.kick}` — the later `.kick` rule (10px, tracking `0.3em`, uppercase, `{colors.gold}`). An earlier rule in the same file says 10.5px and `0.22em`. The later rule wins. Kicks sit above headlines. That is the brand's eyebrow. Keep it.
- **Soon-bar** `{typography.soon}` — `#cc-critical` in `@index.html`. Color `{colors.gold-lt}` on `{colors.primary}`.
- **Label** `{typography.label}` — `label`. Uppercase, color `{colors.mute}`.
- **Field** `{typography.field}` — `input, select, textarea`. The `font` shorthand sets line-height to `normal`. Under 640px the size becomes 16px.
- **Rail** `{typography.rail}` — `.honesty-rail`.
- **Button** `{typography.button}`. **Nav** `{typography.nav}`, color `{colors.soft}`, hover and `aria-current="page"` in `{colors.primary}` at weight 600. **Small** `{typography.small}` is `.small` in `{colors.soft}`. **Tiny** `{typography.tiny}` is `.tiny` in `{colors.mute}`.

Fraunces 900 and Fraunces roman 400 are on the font request and unused by a `font-weight` in the club CSS. `.sportname` asks for Archivo 800, which the font request does not include. `@sport.html` does not use `.sportname`.

Display tracking on the homepage hero is `-0.03em`. Do not tighten it past that. Functional labels stay at the sizes above. The kick is 10px because that is the shipping small-cap, not a new caption size to invent under it.

## Layout

Equal left and right edges. `.wrap` is `max-width: var(--max)` with `--max: 1180px`, centered, gutter `{spacing.gutter}`. Under 640px the gutter is `{spacing.gutter-narrow}`. `#chest .wrap` is `max-width: 1220px`. `.box-stage` is `max-width: 720px`. `.hub` and `.door-list .form` are `max-width: 720px` and `40rem`.

Section padding is `{spacing.section}` (`section` in `@assets/css/site.css`). Under 700px it is `{spacing.section-narrow}`. The homepage then overrides several sections in `#cc-hero-fix`: hero `clamp(40px, 6vh, 80px)` over `clamp(36px, 6vh, 64px)` and `min-height: 0`; `#waitlist` `36px 0 72px`; `#box` `56px 0`; `#chest` `48px 0 64px`. `.water-sec` is `56px 0`. `.trust-sec` is `64px 0`. Footer padding is `64px 0 40px`.

The header is sticky, `z-index: 60`, height `{spacing.bar}`, gap 26px between brand, nav, and the header button. Scroll margin on `#waitlist` and `#wait-boat` is 86px so the bar does not cover the target.

`.sec-head` is a two-column grid, `gap: 48px`, aligned to the end. It stacks under 900px with `gap: 18px`. A kick sits `{spacing.kick-gap}` above its heading (`h2` margin `14px 0 0`). A hero lede sits `{spacing.lede-gap}` under the headline on the homepage.

Breakpoints that actually change the club layout, all `max-width` unless noted:

- 1000px — nav becomes a drawer; chest grid goes to 3.
- 900px — section heads, plans, maker cards, and the homepage how-flow (2 columns) stack or wrap. Zip list goes to 2 columns.
- 880px `min-width` — `.hero` wants `min-height: calc(100svh - 74px)`. Homepage `#cc-hero-fix` sets `min-height: 0` and `display: block` with `!important`, so the homepage hero is not a full viewport.
- 760px — chest grid goes to 2.
- 700px — section padding drops to 64px.
- 640px — gutter 20px, hero type and the zip row stack, wait-card padding becomes `28px 20px`, inputs become 16px / min-height 48px.
- 520px — homepage how-flow is one column; `.two` fields stack; homepage hero clamp tightens.
- 480px — `.brand .n` and `.brand .t` hide. The crest or wordmark remains.
- 460px — generic `.chest` is one column. `#chest` at 420px stays two columns.
- 420px — chest filters can share a row.

There is no 4px spacing scale in the CSS. The numbers above are the measures that repeat. Match a neighbor on the same page before inventing a new gap.

## Elevation & Depth

The club is flat. Depth is a 1px rule in `{colors.line}` or a 2px or 3px top rule in ink, coral, gold, or sunrise. Cards do not float on a shadow by default.

What still has a shadow:

- Mobile nav drawer: `0 18px 28px -24px rgba(8,41,82,.35)`.
- `.maker:hover` and the earlier `.item:hover`: `0 26px 50px -34px rgba(8,41,82,.38)`, plus a lift (see Motion).
- `.mdl-c`: `0 40px 90px -30px rgba(8,41,82,.5)`.
- The stylesheet still has `0 30px 60px -40px rgba(8,41,82,.34)` on `.manifest` and `.box-stage .manifest`. Homepage `#box .box-stage .manifest` sets `box-shadow: none`.

The sticky header is a frost, not a shadow: `backdrop-filter: saturate(1.4) blur(10px)` on `rgba(247,245,241,.92)`. The modal scrim uses `blur(3px)`. That frost is the bar and the scrim. It is not a material for cards, forms, or the hero.

No glow, no colored zero-offset shadow, no gradient mesh.

## Shapes

The later block in `@assets/css/site.css` flattens the early 13–20px radii. What wins:

- `{rounded.control}` — `.btn`, `.hdr-cta` (the later `.btn` rule beats the earlier 11px on `.hdr-cta`), `.nav-toggle`, `.hub-tabs .tab`, `.chest-filt button`, `.t3 .badge`, the "RESERVED" flag on `.plan.hero-plan`.
- `{rounded.panel}` — `.wait-card`, `.hub-card`, `.leave-card`, `.zip-vote`, `.form`, inputs, selects, textareas, `.manifest`, and the grouped selector that also resets `.t3, .maker, .drop, .plan, .item`. Maker, plan, drop, and event blocks then lose their fill and keep a top rule only: ink, coral, or gold, 2px or 3px.
- `{rounded.segment}` — `.seg .o`. It is not in the flatten list, so plan and form segments stay at 11px.
- `{rounded.zip-tile}` — `.zip-map li`, declared after the flatten list.
- `{rounded.how-tab}` and `{rounded.how-step}` — homepage only, in `@index.html` `#cc-critical`. Pill tabs and 16px filled steps. `@assets/css/site.css` never restyles `.how-tab` or `.how-step`.
- `{rounded.swatch}` — the Gulf Sunrise chip by the box note.
- `{rounded.crest-plate}` — the footer mark sits on an oyster plate with 3px padding.

Buttons are almost square. Pills are the homepage how-tabs. Do not spread `{rounded.how-tab}` to other controls. Product photos are square or 4:5 with `border-radius: 0` on the image. The founding burgee is `object-fit: contain` on the `#D3C7BD` cloth (`@assets/css/burgee.css`). Homepage `#cc-hero-fix` caps `.chest.inaugural` at 280px, which beats 360px in `site.css` and 680px in `burgee.css`.

`.plan li` and `.pts li` use a `⚓` glyph as the marker, in `{colors.gold}`, 11px. That is the list mark. How-steps use a gold small-cap index (`01`–`04`) and a 2px `{colors.gold-lt}` arrow with an 8px chevron in `#8C6A24`. The mobile menu is three 16×1.5px ink bars. There is no icon font and no icon sprite.

## Motion & Micro-interaction

Motion is short and eases. Nothing uses a custom cubic-bezier.

- `{motion.control}` — `.btn` (`transition: .16s` on all properties). Hover changes fill or border. The button does not move.
- `{motion.segment}` — `.seg .o`.
- `{motion.lift}` — the later `.item` transition. Hover is `translateY(-4px)`. `.maker` is an earlier `.2s` and `translateY(-3px)`. Chest photos transition `{motion.photo}` and scale to 1.04. `.shot-flag` cancels that scale.
- `{motion.reveal}` — `.rv` starts at `opacity: 0` and `translateY(16px)`, and `.rv.in` settles. `@assets/js/site.js` adds `in`.
- `{motion.faq}` — `.q p` max-height and margin, `ease`.
- `{motion.modal}` — `@keyframes mdlin`, `.28s ease`, 14px rise. The scrim does not animate.

`html { scroll-behavior: smooth }`. `@media (prefers-reduced-motion: reduce)` sets `.rv` to visible with no transition, sets `scroll-behavior: auto`, and drops the modal animation. It does not zero button, segment, lift, or photo transitions. Leave that block as written. Do not add a second motion system on top of it.

## Voice & Content Strategy

Register: a person on the dock, speaking in short sentences. Concrete nouns — slip, cooler, zip, maker, marina, box, water, yard. The slogan under the mark is "Local hands, open water." The quote on the homepage is "Made ashore. Enjoyed aboard." The soon-bar is "Coming soon · First water: Clear Lake, Kemah, Seabrook."

The honesty rail is part of the brand, word for word where it already appears: "Reserved, not billed. Nothing ships. No checkout on this site." The homepage button under the three fields says "Free. No card. Nothing ships." Say the limit in the same breath as the offer. Plans are Deckhand (free), Cavalier ($120 reserved), Commodore ($360 reserved). They are reserved, not billed. The founding burgee is not for sale.

Write "Coastal Cavaliers." Titles and the organization schema carry a qualifier: boat provisioning club, and Galveston Bay or Clear Lake, Kemah, Seabrook. The name collides with a basketball team. Email is orders@coastalcavaliers.com. Claims about food, fees, and delivery stay inside what the page already says. Cottage goods, when sold, carry the maker's name and the home-kitchen mark. Do not invent a marina, a baker, a price that reads as a live product, or a statistic.

Two doors already disagree, and both are live. The homepage form headline is "Three fields, then you're in." and the button is "Leave your name." `/waitlist` headline is "Hear first when we open." and the button is "Save my spot." Header buttons vary by page ("Join the waitlist", "Leave your name", "Apply to sell", "Host a drop"). Match the page you are on. Do not unify them in a drive-by.

Words that already do the work: leave your name, not your card, first water, host marina, nothing ships, we write when this water opens, you set the price, one cooler, one window. The copy uses contractions and the em dash.

## Components

Shared pieces live in `@assets/css/site.css` unless a page is named. States that exist: hover, `:focus-visible`, `.on` for tabs and segments, `[disabled]` on buttons, `[hidden]` on confirm steps. There is no loading spinner. A disabled `.btn` is `opacity: .55` and `cursor: wait`.

- **Primary button** `.btn.dark` — `{components.button-primary}`. Hover `{components.button-primary-hover}`. Full width when it also has `.fbtn`. Under 640px, `.fbtn` and `.cta-row .btn` are at least 48px tall, and the row stacks.
- **Line button** `.btn.line` — `{components.button-line}`. Border `{colors.line-strong}`. Hover border becomes `{colors.primary}`.
- **Gold button** `.btn.gold` — `{components.button-gold}`. Used for the marina request ("Send a request"). Hover in the stylesheet sets the same gold hex again.
- **Header button** `.btn.dark.hdr-cta` — same 2px radius as other buttons. Font size stays 14px (set on `.hdr-cta` after the `.btn` font shorthand). Padding is the full `18px 30px`, because the later `.btn` padding wins over `.hdr-cta`'s `11px 19px`. Under 640px, `.hdr-cta` padding returns to `12px 14px` and the size to 13px.
- **Focus** — `:focus-visible` on links, inputs, selects, and textareas is `outline: 2px solid {colors.gold}` with `outline-offset: 3px`. Inputs also turn their border `{colors.gold}`.
- **Text link** — `{colors.coral-dk}`, no underline, hover `{colors.coral}`. Footer links are `{colors.on-shell}`, hover `{colors.primary}`.
- **Input** — `{components.input}`. Border 1px `{colors.line-strong}`. Textareas `min-height: 84px`. Under 640px, inputs are 16px and at least 48px tall. `.two` is a 12px gap, two columns, one column under 520px. The honeypot `.hp` is off-screen. Copy it onto any new form. Do not show it.
- **Segment** `.seg .o` — radius `{rounded.segment}`, 14px type, border `{colors.line-strong}`. `.on` is weight 600, border `{colors.green}`, wash `{colors.green-lt}`.
- **Wait card** `.wait-card` — `{components.wait-card}`, 1px `{colors.line}` border, 3px top rule in `{colors.shell}`. Under 640px, padding is `28px 20px`. The confirm step (`.wait-confirm`) replaces the fields. The boat step (`.wait-boat`) is optional and sits under a `{colors.line}` rule. Skipping it still leaves the person on the list.
- **Honesty rail** `.honesty-rail` — `{components.honesty-rail}`, 3px left rule in `{colors.gold}`, Archivo 600 at 14px, tracking `0.01em`.
- **Plans** `.plan` — transparent, top rule 2px `{colors.line-strong}`. `.plan.hero-plan` (Cavalier) is a 3px `{colors.gold}` top rule and a "RESERVED" flag in gold with white type, radius 2px. Prices use `{typography.price}`. The anchor marker is the list bullet. `/waitlist` is the page that renders the three plans.
- **How it works** — homepage `#how` only. Tabs `.how-tab` are pills (`{rounded.how-tab}`), 14px Archivo 600, idle `{colors.soft}` on white. `.on` is `{colors.primary}` fill and `{colors.on-primary}` type. Steps are filled oyster cards, radius `{rounded.how-step}`, a gold index, a Fraunces 18px title. Four columns, then two under 900px, then one under 520px. Arrows hide when the grid wraps. This is a clock (members, makers, marinas), not a feature row to copy onto other pages.
- **Zip** — homepage checker is `.zipbox` (white field, line button). Yes is `{colors.green-lt}` with a `{colors.green}` left rule. No is `#F3EFE6` with a gold left rule. The homepage list `.zip-map` is five columns of `{colors.panel}` tiles, radius `{rounded.zip-tile}`. `/waitlist` uses `.zip-vote`, an inline SVG of rectangles, sunrise for the bay cell, `{colors.green-lt}` when a tile is waiting. It is a schematic. Do not swap in a map library.
- **Nav** — sticky bar. Brand is a 42×42 mark plus "Coastal Cavaliers" (Archivo 700, 18px, tracking `-0.02em`) and the slogan in gold (11px, tracking `0.04em`). Links `{typography.nav}`, gap 24px. Under 1000px the toggle (42px, radius `{rounded.control}`) opens the drawer. Current page uses `aria-current="page"`.
- **Footer** — background `{colors.shell}`, type `{colors.on-shell}`. Column titles `footer h4` are Archivo 600, 11px, line-height 1, tracking `0.16em`, uppercase, `{colors.on-shell-gold}`. Mark is 46×46 on an oyster plate, radius `{rounded.crest-plate}`. `.also` sits above the columns, kick in `{colors.on-shell-gold}`. The bottom line is 11.5px, tracking `0.1em`, uppercase, `{colors.on-shell-dim}`: "© 2026 Coastal Cavaliers · Wherever there is saltwater" and "Made ashore. Enjoyed aboard."
- **Chest card** `.item` — no fill. The shot has a 1px `{colors.line}` frame. Tag is `{colors.primary}` with `{colors.shell}` type, or `#A44B24` with white for `.tag.limited`. Title is Fraunces. The meta line `.sm` is 9px Archivo 600, tracking `0.12em`, `{colors.gold}`, uppercase, and on the live cards it says "Preview".
- **Door** `.door-list` — the short club-list form on makers, marinas, chest, and sport. Same fields, same primary button, note "No checkout."
- **Apply hub** `.hub-tabs .tab` — radius `{rounded.control}`, min-height 48px. `.on` is navy fill and oyster type. The card is `.hub-card`, same sunrise top rule as the wait card. `.pitch` is a `{colors.shell-wash}` bar with a gold left rule.

Marks, and which page uses which. Display size is 42×42 in the header and 46×46 in the footer, `object-fit: contain`.

- Crest `@assets/img/crest-gold-96.webp` (and 128w): `/`, `/chest`, `/sport`, `/privacy`.
- Wordmark plate `@assets/img/coastal-cavaliers.webp`: `/waitlist`, `/makers`, `/marinas`, `/apply`, `/404`.
- Sport mark `@assets/img/dog-and-anchor.webp` on `/sport` only.
- Share images are 1200×630 JPEGs: `og-club.jpg`, `og-waitlist.jpg`, `og-apply.jpg`, `og-makers.jpg`, `og-marinas.jpg`. Do not point `og:image` at the crest.
- Product plates are `.webp` in `@assets/img/`. They are photographs or renderings of gear already on `/chest` and the homepage burgee. Alt text names the object. Empty categories say "The line is being cut." Do not add a stock boater, a stock kitchen, or a new crest.

`/app` uses the crest and a sunrise `.doors` strip ("Join the waitlist" / "Preview"). Waterdog uses `@assets/img/leaping-dog.webp` and gold buttons. Those are not club header marks.

## Do's and Don'ts

- **Do** read this file before any UI change, and keep new club UI on these tokens and on `@assets/css/site.css`.
- **Do** keep the oyster page, the navy button, the gold kick, the sunrise footer, and the italic coral second line.
- **Do** keep the honesty rail and the "nothing is billed / nothing ships" line on any form that asks for a name.
- **Do** leave the kick above the headline. It is 10px Archivo, tracking `0.3em`, gold, uppercase.
- **Do** left-align the hero inside `.wrap`. The centered block that already exists is `.say`, the quote.
- **Do** use the crest or the wordmark plate already on that page. Header 42px, footer 46px.
- **Do** keep product shots as framed squares, and the founding burgee uncropped.
- **Do** keep the list marker that already ships: the `⚓` on `.pts` and `.plan`. How-it-works keeps its numbered steps.
- **Do** write the way the live pages write: short, local, and willing to say "not yet."

- **Don't** introduce Inter, Roboto, Arial, Geist, Plus Jakarta Sans, or Space Grotesk. Archivo and Fraunces are the faces. Fraunces is already the display face. Do not swap it.
- **Don't** use a purple gradient, a blue-to-purple gradient, gradient text, cyan-on-navy neon, or a glow. The page has none.
- **Don't** turn the header frost into glassmorphism. No frosted cards, no blur on the hero, no translucent panels over a photo.
- **Don't** center a hero and park three icon cards under it. Don't add an icon-tile grid, a bento, or a row of identical feature cards. The homepage how-block is the one four-step clock, and it stays on `#how`.
- **Don't** round buttons into pills, and don't spread the homepage how-tab's 999px radius.
- **Don't** add emoji bullets, check-mark bullets, or a new icon set. The anchor in the stylesheet is the mark.
- **Don't** write generic product copy: "seamless," "elevate," "unlock," "delight," "the future of," "all-in-one platform," "join thousands." The site names a zip, a slip, and a limit.
- **Don't** invent a marina name, a maker, a live price, a checkout, or a photograph that is not already a file in `@assets/img/`.
- **Don't** replace oyster with pure white, cool gray, or a different cream. White is for fields and line buttons.
- **Don't** set small type on the sunrise footer in `{colors.gold-lt}`. That pale gold is for the navy soon-bar.
- **Don't** restyle `/app` or `/fuel` from this file, and don't treat `sitepkg/` or `README.md`'s colour block as the live spec.
