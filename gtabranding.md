# brand.md — Ivan Resciniti · "Sunset to Neon"

> Source of truth for design tokens, typography, color usage and component patterns (referenced from CLAUDE.md).
> Concept: the page tells a **Miami day → night story on scroll**. The top half is *Golden Hour* (inspired by GTA VI's sunset branding) and the bottom half is *Neon Night* (inspired by 1980s Vice City neon).
> Inspired by, never copied: no Rockstar/GTA logos, no "VI" numeral, no palms inside letters, no words "GTA", "Grand Theft Auto", "Vice City", "Leonida", "Rockstar", no game characters or screenshots.

---

## 0. Brokerage compliance (non-negotiable)

Ivan is a **Licensed Real Estate Broker Associate with Keller Williams Realty Capital (KW Capital)**. On every page:
- Show the brokerage name "Keller Williams Realty Capital" and the KW logo from `brand_assets/` where the current site shows it (hero + footer). **Never recolor, stretch, glow, outline or add effects to the KW logo.** Place it on a solid `--ink` or `--night` area with clear space.
- Keep the footer license line, the REALTOR® and Equal Housing Opportunity notices, and the office address.
- The playful styling applies to Ivan's personal brand only, never to KW marks.

---

## 1. Story map

```
☀ DAY (Golden Hour)   hero · services · partner network · featured listings
◐ DUSK (bridge)       why miami: the combined headline
☾ NIGHT (Neon Night)  contact · footer
```

| | Day half | Night half |
|---|---|---|
| Base surface | Sunset hero, then `sand` | `night` / `night-2` |
| Signature effect | Hard ink offset shadow + soft tinted halo | Neon glow (via pseudo-element opacity) |
| Primary CTA | Gold, square, hard shadow | Neon pink pill, glow |
| Accent script | — | Yellowtail neon script (1–3 words) |

Never mix both signature effects on one element.

---

## 2. Color tokens (exact values, no invented colors)

| Token | Hex | Use |
|---|---|---|
| `cobalt` | `#1B2A8F` | Top of sunset sky |
| `violet` | `#5B2BB5` | Sunset transition |
| `magenta` | `#C2188F` | Sunset mid, shadow tint |
| `hotpink` | `#FF3D8B` | Day accent, hover |
| `orange` | `#FF7A3D` | Horizon |
| `gold` | `#FFB547` | Day CTA only |
| `teal` | `#19C3C3` | Water / "cool" accent (day) |
| `sand` | `#FFF3E6` | Day content background |
| `sand-2` | `#FFE6CF` | Day elevated surface |
| `ink` | `#0B0B12` | Text on light, outlines, hard shadow |
| `muted` | `#6B6478` | Secondary text on sand |
| `neonpink` | `#FF6EC7` | Night accent, script, glow |
| `neonmag` | `#E0218A` | Night hover / glow outer |
| `neonteal` | `#00CED1` | Night labels, links |
| `night` | `#0D0A1F` | Night base |
| `night-2` | `#241146` | Night elevated surface |
| `night-3` | `#3B1E6B` | Night borders, floating surface |
| `linen` | `#F7F3EE` | Text on night |
| `muted-night` | `#A99FC4` | Secondary text on night |
| `peach` | `#FFC8A8` | Pastel Deco band |
| `mint` | `#A8F0D8` | Pastel Deco accent |

Contrast rules: body text is `ink` on sand and `linen` on night. Neon colors are never body text. Gold is never used on sand without an ink border.

### Tailwind config (paste in `<head>` after the CDN script)

```html
<script>
tailwind.config = {
  theme: {
    extend: {
      colors: {
        cobalt:'#1B2A8F', violet:'#5B2BB5', magenta:'#C2188F', hotpink:'#FF3D8B',
        orange:'#FF7A3D', gold:'#FFB547', teal:'#19C3C3', sand:'#FFF3E6', 'sand-2':'#FFE6CF',
        ink:'#0B0B12', muted:'#6B6478', neonpink:'#FF6EC7', neonmag:'#E0218A', neonteal:'#00CED1',
        night:'#0D0A1F', 'night-2':'#241146', 'night-3':'#3B1E6B', linen:'#F7F3EE',
        'muted-night':'#A99FC4', peach:'#FFC8A8', mint:'#A8F0D8'
      },
      fontFamily: {
        display:['"Archivo Black"','sans-serif'],
        serif:['"Abril Fatface"','serif'],
        script:['Yellowtail','cursive'],
        label:['Montserrat','sans-serif'],
        sans:['Inter','system-ui','sans-serif']
      },
      spacing: { 's1':'4px','s2':'8px','s3':'12px','s4':'16px','s5':'24px','s6':'32px','s7':'48px','s8':'64px','s9':'96px','s10':'128px' },
      borderRadius: { card:'12px', pill:'999px' },
      transitionTimingFunction: { spring:'cubic-bezier(.34,1.56,.64,1)', out:'cubic-bezier(.22,1,.36,1)' },
      boxShadow: {
        /* DAY: brand-signature hard offset + layered low-opacity tinted halo */
        'hard':     '6px 6px 0 #0B0B12, 0 18px 40px -12px rgba(194,24,143,.28)',
        'hard-sm':  '3px 3px 0 #0B0B12, 0 10px 24px -10px rgba(194,24,143,.22)',
        /* DEPTH: layered, color-tinted, low opacity */
        'elev-1':   '0 1px 2px rgba(11,11,18,.06), 0 8px 24px -8px rgba(91,43,181,.14)',
        'elev-2':   '0 2px 4px rgba(11,11,18,.08), 0 24px 48px -16px rgba(194,24,143,.22)',
        'float':    '0 4px 8px rgba(11,11,18,.10), 0 40px 80px -24px rgba(27,42,143,.30)',
        /* NIGHT: neon glow (applied on a pseudo-element, animated by opacity only) */
        'glow-pink':'0 0 6px rgba(255,110,199,.9), 0 0 18px rgba(255,110,199,.6), 0 0 42px rgba(224,33,138,.45)',
        'glow-teal':'0 0 6px rgba(0,206,209,.9), 0 0 18px rgba(0,206,209,.55), 0 0 42px rgba(0,206,209,.35)'
      }
    }
  }
}
</script>
```

Fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=Yellowtail&family=Abril+Fatface&family=Archivo+Black&family=Montserrat:wght@700&family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
```

---

## 3. Gradients & texture

Layer multiple radial gradients over a linear base, then add SVG grain.

```css
/* DAY hero sky */
.sky {
  background:
    radial-gradient(60% 45% at 70% 92%, rgba(255,181,71,.85) 0%, rgba(255,122,61,0) 70%),   /* the sun */
    radial-gradient(80% 60% at 15% 20%, rgba(91,43,181,.55) 0%, rgba(91,43,181,0) 70%),     /* violet haze */
    radial-gradient(70% 50% at 50% 60%, rgba(255,61,139,.45) 0%, rgba(255,61,139,0) 70%),   /* pink bloom */
    linear-gradient(180deg,#1B2A8F 0%,#5B2BB5 25%,#C2188F 50%,#FF3D8B 68%,#FF7A3D 88%,#FFB547 100%);
}
/* DUSK bridge */
.dusk {
  background:
    radial-gradient(50% 40% at 50% 35%, rgba(255,122,61,.5) 0%, rgba(255,122,61,0) 70%),
    radial-gradient(70% 50% at 50% 80%, rgba(224,33,138,.35) 0%, rgba(224,33,138,0) 70%),
    linear-gradient(180deg,#FFF3E6 0%,#FF7A3D 25%,#C2188F 55%,#241146 85%,#0D0A1F 100%);
}
/* NIGHT base */
.nightsky {
  background:
    radial-gradient(40% 30% at 85% 10%, rgba(255,110,199,.18) 0%, rgba(255,110,199,0) 70%),
    radial-gradient(50% 40% at 10% 90%, rgba(0,206,209,.14) 0%, rgba(0,206,209,0) 70%),
    linear-gradient(180deg,#0D0A1F 0%,#241146 100%);
}
/* Grain overlay: add <div class="grain"></div> inside any gradient section (position:relative) */
.grain{position:absolute;inset:0;pointer-events:none;opacity:.12;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");}
```

---

## 4. Typography

| Role | Font | Size (mobile → desktop) | Tracking / leading | Notes |
|---|---|---|---|---|
| H1 hero | Archivo Black, lowercase | 44px → 96px | `-0.03em` / 0.95 | Day: white fill, 3px ink stroke (`-webkit-text-stroke` + `paint-order:stroke fill`), `text-shadow:6px 6px 0 #0B0B12` |
| H2 section | Archivo Black, lowercase | 32px → 56px | `-0.03em` / 1.0 | Night: linen fill, no stroke |
| Giant background mark | Abril Fatface | 40vw, max 440px | `-0.03em` | Day hero only: **"IR"** at 20% white opacity. Never "VI" |
| Neon script | Yellowtail | 56px → 128px | 0 / 1 | Night only, 1–3 words, neonpink + glow text-shadow (static, not animated) |
| Label / eyebrow | Montserrat 700, CAPS | 12–13px | `0.2em` | Day: white on an ink tag. Night: neonteal |
| Body | Inter 400 | 16–18px | normal / **1.7** | |
| UI / buttons | Inter 800, CAPS | 13px | `0.1em` | |
| Stats / prices | Archivo Black | 28px → 48px | `-0.03em` | |

Headings and body always use different fonts.

---

## 5. Spacing & depth system

- **Spacing tokens only:** `s1 4 · s2 8 · s3 12 · s4 16 · s5 24 · s6 32 · s7 48 · s8 64 · s9 96 · s10 128` (px). Section padding is `s9` mobile and `s10` desktop. Card padding is `s5`. Grid gaps are `s5`, or `s6` on desktop.
- **Depth layers:**
  | Layer | Day | Night |
  |---|---|---|
  | Base | `sand` | `night` |
  | Elevated (cards, form) | `sand-2` / white + `shadow-elev-1` | `night-2` + 1px `night-3` border |
  | Floating (nav, sticky CTA, dropdowns) | `ink` bar + `shadow-float` | `night-3` + glow pseudo-element |
- z-index scale: base 0 · elevated 10 · floating 50 · nav 100.

---

## 6. Motion

- Animate **only `transform` and `opacity`**. Never `transition-all`. List properties explicitly: `transition: transform .45s cubic-bezier(.34,1.56,.64,1), opacity .3s cubic-bezier(.22,1,.36,1)`.
- Spring easing (`ease-spring`) for hover/press; `ease-out` for fades.
- **Neon glow on hover:** put the glow shadow on an `::after` pseudo-element at `opacity:0`, and transition its opacity to 1. Never animate `box-shadow`.
- **Nav day→night switch:** two stacked wordmark layers (day + glowing night). Crossfade their opacity when the `#night-start` sentinel passes the nav (IntersectionObserver).
- Neon flicker on the footer script: an opacity keyframe, runs once.
- Scroll reveals: `opacity 0→1` plus `translateY(24px→0)`.
- `@media (prefers-reduced-motion: reduce)` disables flicker, reveals and parallax.

---

## 7. Components

### Buttons (every clickable gets hover, focus-visible and active)
| | Day primary | Day secondary | Night primary |
|---|---|---|---|
| Rest | `bg-gold text-ink border-[3px] border-ink shadow-hard` square | `bg-transparent text-white border-[3px] border-white` | Transparent pill, 2px neonpink border, neonpink text, glow `::after` at opacity .6 |
| Hover | `translate(3px,3px)` + `shadow-hard-sm` | `translate(0,-2px)`, bg white/10 | Glow `::after` opacity 1, `scale(1.03)` |
| Active | `translate(6px,6px)`, shadow none | `translate(0,0)` | `scale(.98)` |
| Focus-visible | `outline:3px solid #19C3C3; outline-offset:4px` | same | `outline:3px solid #00CED1; outline-offset:4px` |

### Nav (floating)
`ink` bar, sticky, `shadow-float`. Left: Ivan's logo from `brand_assets/` (or a lowercase "ivan resciniti" wordmark if the file is missing). Right: Home · Services · Listings · Miami · About · Contact, plus EN | ES | IT. Links: hover underline grows via `scaleX`, focus-visible teal outline. At night the wordmark crossfades to the glowing version.

### Service cards (day)
A 3-up panel grid separated by 4px ink borders (no gaps; it reads like a key-art poster). Each panel has a gradient icon tile (cool, warm, violet), an H3 in Archivo Black, and body text. On hover the panel lifts `translateY(-4px)` with spring easing, and the icon tile rotates −3°.

### Listing cards (day)
- Image `placehold.co/800x600` (or real photos), with two overlays: `bg-gradient-to-t from-black/60` plus a color treatment layer with `mix-blend-multiply` (cool: teal→cobalt at 35%; warm: hotpink→orange at 35%; alternate).
- Price in Archivo Black over the image bottom-left in white; details below on sand-2.
- On hover the image scales to 1.05 (transform), and the card goes to `shadow-elev-2` via a crossfaded pseudo-element.

### Partner network (day)
Chips: `sand-2` pills, 2px ink border, Inter 600. On hover `translateY(-2px)`.

### Stats (hero + Why Miami)
Big number in Archivo Black, label in Montserrat caps. Day: white on the sky. Dusk: white with an ink stroke.

### Dusk bridge (Why Miami)
`.dusk` gradient + grain, min-height 70vh, centered. The combined headline: Archivo Black "miami looks better" + Yellowtail neon "after dark". The section copy sits on a `sand-2/90` card (elevated) in the upper half, or on `night-2/80` lower down. Black palm silhouettes (original SVG) along the bottom edge.

### Contact (night)
- Left: phone, email, office, each with a neonteal icon. Links get hover glow (`::after` opacity) and a focus-visible teal outline.
- Right: form on `night-2`, 1px `night-3` border, `shadow-float`. Inputs: `night` background, linen text, 1px `night-3` border; on focus a 2px neonteal ring (outline, not animated). Labels in Montserrat caps muted-night.
- Submit is the night primary button.

### Pastel Deco band (optional inside the night half, only if content exists, e.g. About)
`peach` background with a mint "porthole" (circle) image frame and an ink text area.

### Footer (night)
Neon script sign-off "See you in Miami." (flicker once). Then logo, name, title, nav, EN|ES|IT, © year, license line, REALTOR® + Equal Housing Opportunity, office address, and the KW logo on a solid night background (no effects).

---

## 8. Imagery

- All photos get the two overlays from the listing card pattern.
- Hero background: Ivan's existing YouTube video (muted, autoplay, loop, no controls) at 25% opacity under the `.sky` gradient, or `brand_assets/ReferenceImage.png` (skyline) if present.
- Palm silhouettes are an original inline SVG in `ink`. Never placed inside letterforms.

---

## 9. Voice

Day: warm and confident. Night: cinematic and playful. Short lines. No crime or "theft" jokes. Keep Ivan's existing claims exactly as written (e.g., "#1 Brokerage Worldwide", "150+ Nationalities Served"). Don't invent stats or testimonials.
