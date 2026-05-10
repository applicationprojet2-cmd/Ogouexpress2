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
