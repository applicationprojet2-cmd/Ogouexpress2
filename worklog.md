---
Task ID: 1
Agent: Main Agent
Task: Rebuild OgouExpress landing page with cinematic "Luxe de Minuit" design

Work Log:
- Installed gsap@3.15.0 with ScrollTrigger plugin
- Rewrote globals.css with SVG noise overlay, magnetic button styles, typing cursor, pulse dot, ECG animation, scanning line, rotating geometry keyframes, custom scrollbar
- Rewrote layout.tsx with Inter + Playfair Display (italic) + JetBrains Mono via next/font/google, SVG noise filter in body
- Built complete 1364-line cinematic landing page with:
  - A. Navbar "L'Île Flottante": Fixed pill, morphing transparent→blurred on scroll via IntersectionObserver, mobile overlay menu
  - B. Hero "Le Plan d'Ouverture": 100dvh, Unsplash marble bg, heavy gradient overlay, "La livraison rencontre l'instantané." dual typography, GSAP stagger fade-up
  - C. Fonctionnalités: 3 interactive micro-UI cards (DiagnosticMixer cycling, TelemetryTypewriter live typing, ProtocolCursor animated cursor on weekly grid)
  - D. Philosophie "Le Manifeste": Parallax Unsplash architecture bg at 10% opacity, contrasting declarations, GSAP ScrollTrigger line reveal
  - E. Protocole "Archive Empilée": 3 sticky stacking cards with GSAP scrub (scale/blur/opacity), each with SVG animation (rotating circles, scanning grid, ECG waveform)
  - F. Tarification: 3-tier pricing (Essentiel 1500 / Performance 3000 / Entreprise 5500 FCFA), Performance highlighted with champagne ring + glow
  - G. CTA Banner: Full-width champagne bg, Playfair italic title
  - H. Footer: 4-column grid, social icons, "Système Opérationnel" pulsing indicator, rounded-t-[4rem]
  - I. Contact Dialog: Dark themed, opens from all CTA buttons, shows selected plan badge

Stage Summary:
- Complete cinematic rebuild using "Luxe de Minuit" preset (Obsidienne/Champagne/Ivoire/Ardoise palette)
- GSAP 3 with ScrollTrigger for all animations (context/cleanup pattern)
- Magnetic buttons with sliding background layer
- 3 truly interactive feature cards (not static)
- 3 SVG animations in protocol section
- Zero lint errors, dev server running successfully

---
Task ID: 2
Agent: Main Agent
Task: Integrate uploaded courier image as hero background

Work Log:
- Copied uploaded image from /upload/male-courier-carries-heavy-parcel-boxes-drives-slowly-motorbike-wears-protective-helmet-head.jpg to /public/hero-bg.jpg
- Updated hero section backgroundImage URL from Unsplash external URL to local /hero-bg.jpg
- Verified dev server compiled successfully with Fast Refresh
- Lint passed with no errors

Stage Summary:
- Hero section now uses the uploaded courier/motorbike image as background
- Image is served locally from /public/hero-bg.jpg
- All existing gradient overlays and text content remain intact

---
Task ID: 3
Agent: Sub Agent
Task: Lighten OgouExpress theme from dark to light (preserve champagne gold #C9A84C accent)

Work Log:
- Read full page.tsx (1364 lines), layout.tsx, and globals.css before making changes
- Applied systematic color mapping to transform dark theme to light theme:

### page.tsx changes:
- **DiagnosticMixer**: `bg-[#0D0D12]/60` → `bg-[#F5F0EA]`, `text-[#FAF8F5]` → `text-[#1A1A2E]`, `text-[#FAF8F5]/40` → `text-[#9A9A9A]`
- **TelemetryTypewriter**: `bg-[#0D0D12]/60` → `bg-[#F5F0EA]`, `text-[#FAF8F5]/80` → `text-[#2A2A3A]`
- **ProtocolCursor**: `bg-[#0D0D12]/60` → `bg-[#F5F0EA]`, inactive day/save buttons `bg-[#2A2A35] text-[#FAF8F5]/50` → `bg-[#EDEAE4] text-[#6B6B7B]`
- **ScanningGridSVG**: `fill="#FAF8F5"` → `fill="#1A1A2E"` (dots visible on light bg)
- **ContactFormDialog**: `bg-[#2A2A35] border border-[#2A2A35] text-[#FAF8F5]` → `bg-white border border-[#E8E4DC] text-[#1A1A2E]`, labels `text-[#FAF8F5]/70` → `text-[#4A4A5A]`, inputs `bg-[#0D0D12]/50 border-[#2A2A35] text-[#FAF8F5]` → `bg-[#F5F0EA] border-[#E8E4DC] text-[#1A1A2E]`, descriptions `text-[#FAF8F5]/50` → `text-[#6B6B7B]`
- **Navbar scrolled**: `bg-[#0D0D12]/60 backdrop-blur-xl border border-[#2A2A35]/50 shadow-2xl` → `bg-white/80 backdrop-blur-xl border border-[#E8E4DC] shadow-lg`, nav links scrolled `text-[#FAF8F5]/70` → `text-[#4A4A5A]`
- **Feature cards**: `bg-[#2A2A35] border border-[#2A2A35]` → `bg-white border border-[#E8E4DC] shadow-sm`, headings `text-[#FAF8F5]` → `text-[#1A1A2E]`, descriptions `text-[#FAF8F5]/50` → `text-[#6B6B7B]`
- **Section headings** (Features, Protocole, Tarifs): `text-[#FAF8F5]` → `text-[#1A1A2E]`
- **Philosophie**: overlay `bg-[#0D0D12]/70` → `bg-[#FAF8F5]/85`, text `text-[#FAF8F5]/50` → `text-[#6B6B7B]`, big quote `text-[#FAF8F5]` → `text-[#1A1A2E]`
- **Protocole cards**: `bg-[#2A2A35] border border-[#2A2A35]/50` → `bg-white border border-[#E8E4DC] shadow-sm`, headings/descriptions updated
- **Pricing cards**: `bg-[#2A2A35] border border-[#2A2A35]/50` → `bg-white border border-[#E8E4DC] shadow-sm`, Performance card `bg-[#2A2A35]` → `bg-white`, headings `text-[#FAF8F5]` → `text-[#1A1A2E]`, FCFA `text-[#FAF8F5]/40` → `text-[#9A9A9A]`, Separators `bg-[#2A2A35]` → `bg-[#E8E4DC]`, list items `text-[#FAF8F5]/60` → `text-[#6B6B7B]`

### Sections preserved as dark (no changes):
- Hero section (lines ~860-903) — dark overlay with background image
- Mobile menu overlay — `bg-[#0D0D12]/95` and `text-[#FAF8F5]` kept
- Footer — all dark colors preserved for anchoring
- Navbar not-scrolled state — transparent over dark hero
- CTA banner button — dark button on gold background
- All `text-[#C9A84C]`, `bg-[#C9A84C]`, `bg-[#C9A84C]/10`, `bg-[#C9A84C]/20`, `border-[#C9A84C]/30` preserved

### layout.tsx changes:
- Body classes: `bg-[#0D0D12] text-[#FAF8F5]` → `bg-[#FAF8F5] text-[#1A1A2E]`

### globals.css changes:
- Scrollbar track: `#0D0D12` → `#FAF8F5`
- Scrollbar thumb: `#2A2A35` → `#D5D0C8`
- Scrollbar thumb hover: `#C9A84C` kept (champagne gold accent)

Stage Summary:
- Complete dark-to-light theme transformation preserving premium champagne gold (#C9A84C) accent
- Hero, mobile menu, and footer kept dark for visual contrast and anchoring
- All card backgrounds now white with light borders and subtle shadows
- Text colors mapped from light-on-dark to dark-on-light systematically
- Zero lint errors
