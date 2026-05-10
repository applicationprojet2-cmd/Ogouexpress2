'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Menu,
  X,
  Zap,
  Target,
  Shield,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════════════════════════
   MAGNETIC BUTTON COMPONENT
   ═══════════════════════════════════════════════════════ */
function MagneticButton({
  children,
  className = '',
  bgSlideColor = '#C9A84C',
  onClick,
  ...props
}: React.ComponentProps<'button'> & { bgSlideColor?: string }) {
  return (
    <button
      className={`magnetic-btn relative overflow-hidden rounded-full font-medium cursor-pointer ${className}`}
      onClick={onClick}
      {...props}
    >
      <span
        className="btn-bg-slide rounded-full"
        style={{ background: bgSlideColor }}
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}

/* ═══════════════════════════════════════════════════════
   CARD 1 — MÉLANGEUR DIAGNOSTIQUE (Cycling Cards)
   ═══════════════════════════════════════════════════════ */
const metrics = [
  { label: 'Moins de 2h', value: '<2h', desc: 'Temps de livraison moyen' },
  { label: 'Coursier en 15 min', value: '15m', desc: 'Prise en charge rapide' },
  { label: '7j/7 disponible', value: '24/7', desc: 'Service continu' },
];

function DiagnosticMixer() {
  const [items, setItems] = useState(metrics);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) => {
        const copy = [...prev];
        const last = copy.pop()!;
        copy.unshift(last);
        return copy;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col gap-3 mt-6 h-[200px] overflow-hidden">
      {items.map((m, i) => (
        <div
          key={`${m.value}-${i}`}
          className="flex items-center gap-4 bg-[#0D0D12]/60 rounded-[1.2rem] p-4 transition-all duration-700"
          style={{
            transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            opacity: i === 0 ? 1 : i === 1 ? 0.6 : 0.3,
            transform: `translateY(${i * 8}px) scale(${1 - i * 0.03})`,
          }}
        >
          <span className="font-[family-name:var(--font-jetbrains)] text-[#C9A84C] text-2xl font-bold min-w-[56px]">
            {m.value}
          </span>
          <div>
            <p className="text-[#FAF8F5] text-sm font-medium">{m.label}</p>
            <p className="text-[#FAF8F5]/40 text-xs">{m.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   CARD 2 — MACHINE À ÉCRIRE TÉLÉMÉTRIE (Typing Animation)
   ═══════════════════════════════════════════════════════ */
const telemetryMessages = [
  'Coursier #47 en approche — Cocody Riviera',
  'Colis scanné — Confirmation enregistrée',
  'Livraison en cours — Arrivée estimée: 12 min',
];

function TelemetryTypewriter() {
  const [text, setText] = useState('');
  const [msgIndex, setMsgIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentMsg = telemetryMessages[msgIndex];
    if (charIndex < currentMsg.length) {
      const timeout = setTimeout(() => {
        setText(currentMsg.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 40 + Math.random() * 40);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setText('');
        setCharIndex(0);
        setMsgIndex((prev) => (prev + 1) % telemetryMessages.length);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, msgIndex]);

  return (
    <div className="mt-6 bg-[#0D0D12]/60 rounded-[1.2rem] p-4 font-[family-name:var(--font-jetbrains)]">
      <div className="flex items-center gap-2 mb-3">
        <span className="pulse-dot inline-block w-2 h-2 rounded-full bg-emerald-400" />
        <span className="text-emerald-400 text-xs uppercase tracking-wider">
          Flux en Direct
        </span>
      </div>
      <p className="text-[#FAF8F5]/80 text-sm min-h-[1.5rem]">
        {text}
        <span className="typing-cursor text-[#C9A84C] ml-0.5">▎</span>
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   CARD 3 — PLANIFICATEUR PROTOCOLE CURSEUR (Animated Cursor)
   ═══════════════════════════════════════════════════════ */
const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

function ProtocolCursor() {
  const [activeDay, setActiveDay] = useState(-1);
  const [cursorPos, setCursorPos] = useState({ x: -20, y: 15 });
  const [saved, setSaved] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const phaseRef = useRef(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const runCycle = () => {
      const targetDay = 2; // Wednesday (index 2)

      // Phase 0: Enter from left
      phaseRef.current = 0;
      setCursorVisible(true);
      setCursorPos({ x: -20, y: 15 });
      setActiveDay(-1);
      setSaved(false);

      // Phase 1: Move to target day
      timerRef.current = setTimeout(() => {
        phaseRef.current = 1;
        setCursorPos({ x: targetDay * 52 + 16, y: 15 });
      }, 800);

      // Phase 2: Click day (highlight)
      timerRef.current = setTimeout(() => {
        phaseRef.current = 2;
        setActiveDay(targetDay);
      }, 1800);

      // Phase 3: Move to save button
      timerRef.current = setTimeout(() => {
        phaseRef.current = 3;
        setCursorPos({ x: 200, y: 70 });
      }, 2800);

      // Phase 4: Click save
      timerRef.current = setTimeout(() => {
        phaseRef.current = 4;
        setSaved(true);
      }, 3600);

      // Phase 5: Fade out cursor, reset
      timerRef.current = setTimeout(() => {
        setCursorVisible(false);
      }, 4200);
    };

    runCycle();
    const interval = setInterval(runCycle, 6000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="mt-6 bg-[#0D0D12]/60 rounded-[1.2rem] p-4 relative">
      <div className="flex gap-2 mb-4">
        {days.map((d, i) => (
          <div
            key={i}
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-300 ${
              activeDay === i
                ? 'bg-[#C9A84C] text-[#0D0D12] scale-95'
                : 'bg-[#2A2A35] text-[#FAF8F5]/50'
            }`}
          >
            {d}
          </div>
        ))}
      </div>
      <button
        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
          saved
            ? 'bg-[#C9A84C] text-[#0D0D12]'
            : 'bg-[#2A2A35] text-[#FAF8F5]/50'
        }`}
      >
        {saved ? '✓ Sauvegardé' : 'Sauvegarder'}
      </button>

      {/* Animated cursor */}
      {cursorVisible && (
        <svg
          className="absolute transition-all duration-500"
          style={{
            left: cursorPos.x,
            top: cursorPos.y,
            transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
          width="16"
          height="20"
          viewBox="0 0 16 20"
        >
          <path
            d="M0 0L16 12L8 12L4 20L0 0Z"
            fill="#C9A84C"
            opacity={0.9}
          />
        </svg>
      )}

      <div className="flex gap-2 mt-4">
        {['Vérifié', 'Assuré', 'Garanti'].map((label) => (
          <span
            key={label}
            className="text-xs text-[#C9A84C] bg-[#C9A84C]/10 px-2 py-1 rounded-lg"
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SVG ANIMATIONS FOR PROTOCOLE SECTION
   ═══════════════════════════════════════════════════════ */
function RotatingCirclesSVG() {
  return (
    <svg viewBox="0 0 200 200" className="w-full max-w-[280px] mx-auto">
      <circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="#C9A84C"
        strokeWidth="0.5"
        opacity="0.3"
        className="slow-rotate origin-center"
        style={{ transformOrigin: '100px 100px' }}
      />
      <circle
        cx="100"
        cy="100"
        r="55"
        fill="none"
        stroke="#C9A84C"
        strokeWidth="0.8"
        opacity="0.5"
        className="slow-rotate origin-center"
        style={{
          animationDirection: 'reverse',
          animationDuration: '14s',
          transformOrigin: '100px 100px',
        }}
      />
      <circle
        cx="100"
        cy="100"
        r="30"
        fill="none"
        stroke="#C9A84C"
        strokeWidth="1.2"
        opacity="0.7"
        className="slow-rotate origin-center"
        style={{
          animationDuration: '8s',
          transformOrigin: '100px 100px',
        }}
      />
      <circle cx="100" cy="100" r="3" fill="#C9A84C" opacity="0.9" />
      {/* Small marker dots */}
      <circle cx="100" cy="20" r="2" fill="#C9A84C" opacity="0.6" className="slow-rotate origin-center" style={{ transformOrigin: '100px 100px' }} />
      <circle cx="45" cy="145" r="2" fill="#C9A84C" opacity="0.5" className="slow-rotate origin-center" style={{ animationDirection: 'reverse', animationDuration: '14s', transformOrigin: '100px 100px' }} />
    </svg>
  );
}

function ScanningGridSVG() {
  const lineRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    if (!lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(lineRef.current, {
        y: 160,
        duration: 3,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  const dots = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 5; col++) {
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={30 + col * 35}
          cy={15 + row * 20}
          r="2"
          fill="#FAF8F5"
          opacity="0.2"
        />
      );
    }
  }

  return (
    <svg viewBox="0 0 200 180" className="w-full max-w-[280px] mx-auto">
      {dots}
      <rect
        ref={lineRef}
        x="10"
        y="0"
        width="180"
        height="2"
        rx="1"
        fill="#C9A84C"
        opacity="0.8"
      />
    </svg>
  );
}

function ECGWaveformSVG() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!pathRef.current) return;
    const length = pathRef.current.getTotalLength();
    const ctx = gsap.context(() => {
      gsap.set(pathRef.current, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });
      gsap.to(pathRef.current, {
        strokeDashoffset: 0,
        duration: 3,
        ease: 'none',
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <svg viewBox="0 0 300 100" className="w-full max-w-[320px] mx-auto">
      <path
        ref={pathRef}
        d="M0 50 L60 50 L70 50 L80 20 L90 80 L100 10 L110 90 L120 50 L130 50 L190 50 L200 50 L210 20 L220 80 L230 10 L240 90 L250 50 L260 50 L300 50"
        fill="none"
        stroke="#C9A84C"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════
   CONTACT FORM DIALOG
   ═══════════════════════════════════════════════════════ */
interface ContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedPlan?: string | null;
}

function ContactFormDialog({ open, onOpenChange, selectedPlan }: ContactDialogProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    prenom: '',
    nom: '',
    telephone: '',
    email: '',
    adresseDepart: '',
    adresseArrivee: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setForm({
      prenom: '',
      nom: '',
      telephone: '',
      email: '',
      adresseDepart: '',
      adresseArrivee: '',
      message: '',
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-[#2A2A35] border border-[#2A2A35] text-[#FAF8F5] sm:max-w-lg rounded-[2rem] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-[family-name:var(--font-inter)] text-xl tracking-[-0.02em]">
            Commander une livraison
          </DialogTitle>
          <DialogDescription className="text-[#FAF8F5]/50">
            Remplissez vos informations pour démarrer.
          </DialogDescription>
        </DialogHeader>

        {selectedPlan && (
          <div className="bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-[1.2rem] p-3 flex items-center gap-2">
            <span className="text-[#C9A84C] text-sm font-medium">Plan sélectionné :</span>
            <Badge className="bg-[#C9A84C] text-[#0D0D12] border-none">{selectedPlan}</Badge>
          </div>
        )}

        {submitted ? (
          <div className="flex flex-col items-center py-8 gap-4">
            <CheckCircle className="w-16 h-16 text-[#C9A84C]" />
            <h3 className="font-[family-name:var(--font-inter)] text-xl tracking-[-0.02em]">
              Demande envoyée !
            </h3>
            <p className="text-[#FAF8F5]/50 text-sm text-center">
              Notre équipe vous contactera dans les plus brefs délais.
            </p>
            <Button
              onClick={handleClose}
              className="bg-[#C9A84C] text-[#0D0D12] hover:bg-[#C9A84C]/90 rounded-full"
            >
              Fermer
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label className="text-[#FAF8F5]/70 text-xs">Prénom</Label>
                <Input
                  name="prenom"
                  value={form.prenom}
                  onChange={handleChange}
                  className="bg-[#0D0D12]/50 border-[#2A2A35] text-[#FAF8F5] rounded-xl focus-visible:ring-[#C9A84C]/30"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label className="text-[#FAF8F5]/70 text-xs">Nom</Label>
                <Input
                  name="nom"
                  value={form.nom}
                  onChange={handleChange}
                  className="bg-[#0D0D12]/50 border-[#2A2A35] text-[#FAF8F5] rounded-xl focus-visible:ring-[#C9A84C]/30"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-[#FAF8F5]/70 text-xs">
                Téléphone <span className="text-[#C9A84C]">*</span>
              </Label>
              <Input
                name="telephone"
                required
                value={form.telephone}
                onChange={handleChange}
                placeholder="+225 XX XX XX XX"
                className="bg-[#0D0D12]/50 border-[#2A2A35] text-[#FAF8F5] rounded-xl focus-visible:ring-[#C9A84C]/30"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-[#FAF8F5]/70 text-xs">Email (optionnel)</Label>
              <Input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="bg-[#0D0D12]/50 border-[#2A2A35] text-[#FAF8F5] rounded-xl focus-visible:ring-[#C9A84C]/30"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-[#FAF8F5]/70 text-xs">
                Adresse départ <span className="text-[#C9A84C]">*</span>
              </Label>
              <Input
                name="adresseDepart"
                required
                value={form.adresseDepart}
                onChange={handleChange}
                placeholder="Ex: Cocody Riviera 3"
                className="bg-[#0D0D12]/50 border-[#2A2A35] text-[#FAF8F5] rounded-xl focus-visible:ring-[#C9A84C]/30"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-[#FAF8F5]/70 text-xs">
                Adresse arrivée <span className="text-[#C9A84C]">*</span>
              </Label>
              <Input
                name="adresseArrivee"
                required
                value={form.adresseArrivee}
                onChange={handleChange}
                placeholder="Ex: Plateau Avenue Franchet d'Espérey"
                className="bg-[#0D0D12]/50 border-[#2A2A35] text-[#FAF8F5] rounded-xl focus-visible:ring-[#C9A84C]/30"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-[#FAF8F5]/70 text-xs">Message (optionnel)</Label>
              <Textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Instructions spéciales..."
                className="bg-[#0D0D12]/50 border-[#2A2A35] text-[#FAF8F5] rounded-xl focus-visible:ring-[#C9A84C]/30 min-h-[80px]"
              />
            </div>
            <MagneticButton
              type="submit"
              className="w-full bg-[#C9A84C] text-[#0D0D12] py-3 mt-2 text-sm font-semibold"
              bgSlideColor="#FAF8F5"
            >
              Envoyer la demande
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function OgouExpressLanding() {
  /* ---- State ---- */
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  /* ---- Refs ---- */
  const heroRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const featuresRef = useRef<HTMLElement>(null);
  const philosophieRef = useRef<HTMLElement>(null);
  const protocoleRef = useRef<HTMLElement>(null);
  const tarifsRef = useRef<HTMLElement>(null);
  const ctaBannerRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  /* ---- Open Dialog Helpers ---- */
  const openDialog = useCallback((plan?: string) => {
    setSelectedPlan(plan || null);
    setDialogOpen(true);
  }, []);

  /* ---- IntersectionObserver for Navbar ---- */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  /* ---- GSAP Animations ---- */
  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Hero stagger */
      gsap.fromTo(
        '.hero-stagger',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 1,
          ease: 'power3.out',
          delay: 0.3,
        }
      );

      /* Features cards entrance */
      gsap.fromTo(
        '.feature-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: featuresRef.current,
            start: 'top 80%',
          },
        }
      );

      /* Philosophie word reveal */
      const philosophieLines = document.querySelectorAll('.philosophie-line');
      philosophieLines.forEach((line) => {
        gsap.fromTo(
          line,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: line,
              start: 'top 85%',
            },
          }
        );
      });

      /* Protocole sticky stacking */
      const protocoleCards = document.querySelectorAll('.protocole-card');
      protocoleCards.forEach((card, i) => {
        if (i < protocoleCards.length - 1) {
          gsap.to(card, {
            scale: 0.92,
            filter: 'blur(8px)',
            opacity: 0.4,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: protocoleCards[i + 1],
              start: 'top bottom',
              end: 'top 10%',
              scrub: 1,
            },
          });
        }
      });

      /* Pricing entrance */
      gsap.fromTo(
        '.pricing-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: tarifsRef.current,
            start: 'top 80%',
          },
        }
      );

      /* CTA banner entrance */
      gsap.fromTo(
        '.cta-banner-content',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaBannerRef.current,
            start: 'top 80%',
          },
        }
      );

      /* Footer entrance */
      gsap.fromTo(
        '.footer-content',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  /* ---- Nav links ---- */
  const navLinks = [
    { label: 'Fonctionnalités', href: '#fonctionnalites' },
    { label: 'Protocole', href: '#protocole' },
    { label: 'Tarifs', href: '#tarifs' },
  ];

  return (
    <>
      {/* ═══════════════════════════════════════════
          A. NAVBAR — L'Île Flottante
          ═══════════════════════════════════════════ */}
      <nav
        ref={navRef}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 rounded-full transition-all duration-500 px-6 py-3 flex items-center gap-6 ${
          scrolled
            ? 'bg-[#0D0D12]/60 backdrop-blur-xl border border-[#2A2A35]/50 shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <a
          href="#"
          className={`font-[family-name:var(--font-inter)] font-bold text-lg tracking-[-0.02em] whitespace-nowrap transition-colors duration-300 ${
            scrolled ? 'text-[#C9A84C]' : 'text-[#FAF8F5]'
          }`}
        >
          OgouExpress
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-300 hover:text-[#C9A84C] ${
                scrolled ? 'text-[#FAF8F5]/70' : 'text-[#FAF8F5]/60'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <MagneticButton
          onClick={() => openDialog()}
          className={`hidden md:flex text-sm px-5 py-2 ${
            scrolled
              ? 'bg-[#C9A84C] text-[#0D0D12]'
              : 'bg-[#C9A84C]/20 text-[#C9A84C] border border-[#C9A84C]/30'
          }`}
          bgSlideColor={scrolled ? '#FAF8F5' : '#C9A84C'}
        >
          Commander
        </MagneticButton>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#FAF8F5] cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0D0D12]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-2xl font-[family-name:var(--font-inter)] text-[#FAF8F5] tracking-[-0.02em] hover:text-[#C9A84C] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <MagneticButton
            onClick={() => {
              setMobileMenuOpen(false);
              openDialog();
            }}
            className="bg-[#C9A84C] text-[#0D0D12] text-lg px-8 py-3"
          >
            Commander
          </MagneticButton>
        </div>
      )}

      {/* ═══════════════════════════════════════════
          B. HERO — Le Plan d'Ouverture
          ═══════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative h-[100dvh] w-full flex items-end overflow-hidden"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D12] via-[#0D0D12]/80 to-transparent" />

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-16 md:pb-24 md:px-12">
          <h1 className="mb-6">
            <span className="hero-stagger block font-[family-name:var(--font-inter)] font-normal text-3xl md:text-4xl tracking-[-0.02em] text-[#FAF8F5]">
              La livraison rencontre
            </span>
            <span className="hero-stagger block font-[family-name:var(--font-playfair)] text-6xl md:text-7xl lg:text-8xl text-[#C9A84C] leading-tight mt-2">
              l&apos;instantané.
            </span>
          </h1>
          <p className="hero-stagger max-w-xl text-[#FAF8F5]/60 text-base md:text-lg leading-relaxed mb-8">
            OgouExpress — Colis livrés en moins de 2h partout à Abidjan. Vitesse
            fulgurante, précision absolue, fiabilité sans faille.
          </p>
          <div className="hero-stagger">
            <MagneticButton
              onClick={() => openDialog()}
              className="bg-[#C9A84C] text-[#0D0D12] px-8 py-4 text-base font-semibold"
              bgSlideColor="#FAF8F5"
            >
              Commander une livraison
              <ChevronRight className="w-5 h-5" />
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          C. FONCTIONNALITÉS — 3 Interactive Cards
          ═══════════════════════════════════════════ */}
      <section
        ref={featuresRef}
        id="fonctionnalites"
        className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <p className="text-[#C9A84C] text-sm uppercase tracking-widest font-[family-name:var(--font-jetbrains)] mb-3">
            Fonctionnalités
          </p>
          <h2 className="font-[family-name:var(--font-inter)] text-3xl md:text-4xl tracking-[-0.02em] text-[#FAF8F5]">
            Conçu pour l&apos;excellence
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="feature-card bg-[#2A2A35] border border-[#2A2A35] rounded-[2rem] p-8 lift-hover">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-[#C9A84C]" />
              <h3 className="font-[family-name:var(--font-inter)] text-lg tracking-[-0.02em] text-[#FAF8F5]">
                Vitesse Fulgurante
              </h3>
            </div>
            <p className="text-[#FAF8F5]/50 text-sm mb-1">
              Colis livrés en moins de 2 heures
            </p>
            <DiagnosticMixer />
          </div>

          {/* Card 2 */}
          <div className="feature-card bg-[#2A2A35] border border-[#2A2A35] rounded-[2rem] p-8 lift-hover">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-5 h-5 text-[#C9A84C]" />
              <h3 className="font-[family-name:var(--font-inter)] text-lg tracking-[-0.02em] text-[#FAF8F5]">
                Précision Absolue
              </h3>
            </div>
            <p className="text-[#FAF8F5]/50 text-sm mb-1">
              Suivi en temps réel de chaque livraison
            </p>
            <TelemetryTypewriter />
          </div>

          {/* Card 3 */}
          <div className="feature-card bg-[#2A2A35] border border-[#2A2A35] rounded-[2rem] p-8 lift-hover">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-5 h-5 text-[#C9A84C]" />
              <h3 className="font-[family-name:var(--font-inter)] text-lg tracking-[-0.02em] text-[#FAF8F5]">
                Fiabilité Sans Faille
              </h3>
            </div>
            <p className="text-[#FAF8F5]/50 text-sm mb-1">
              Coursiers vérifiés et colis assurés
            </p>
            <ProtocolCursor />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          D. PHILOSOPHIE — Le Manifeste
          ═══════════════════════════════════════════ */}
      <section
        ref={philosophieRef}
        className="relative py-32 md:py-44 px-6 md:px-12 overflow-hidden"
      >
        {/* Background texture */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-[#0D0D12]/70" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <p className="philosophie-line font-[family-name:var(--font-inter)] text-lg md:text-xl text-[#FAF8F5]/50 max-w-2xl mx-auto leading-relaxed mb-8">
            La plupart des services de livraison se concentrent sur : le volume et
            les délais standards.
          </p>
          <p className="philosophie-line font-[family-name:var(--font-inter)] text-lg md:text-xl text-[#FAF8F5]/50 max-w-2xl mx-auto leading-relaxed mb-2">
            Nous nous concentrons sur :
          </p>
          <p className="philosophie-line font-[family-name:var(--font-playfair)] text-4xl md:text-6xl lg:text-7xl text-[#FAF8F5] leading-tight">
            la <span className="text-[#C9A84C]">vitesse chirurgicale</span>.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          E. PROTOCOLE — Archive Empilée Sticky
          ═══════════════════════════════════════════ */}
      <section
        ref={protocoleRef}
        id="protocole"
        className="px-6 md:px-12 max-w-6xl mx-auto pb-24"
      >
        <div className="text-center mb-16">
          <p className="text-[#C9A84C] text-sm uppercase tracking-widest font-[family-name:var(--font-jetbrains)] mb-3">
            Protocole
          </p>
          <h2 className="font-[family-name:var(--font-inter)] text-3xl md:text-4xl tracking-[-0.02em] text-[#FAF8F5]">
            Notre méthode
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          {/* Card 1 — Commande */}
          <div className="protocole-card sticky top-8 bg-[#2A2A35] rounded-[3rem] border border-[#2A2A35]/50 p-8 md:p-12 z-10">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="flex-1">
                <span className="font-[family-name:var(--font-jetbrains)] text-[#C9A84C] text-sm">
                  01
                </span>
                <h3 className="font-[family-name:var(--font-inter)] text-2xl md:text-3xl tracking-[-0.02em] text-[#FAF8F5] mt-2 mb-4">
                  Commande
                </h3>
                <p className="text-[#FAF8F5]/50 leading-relaxed">
                  Vous passez commande, notre système localise le coursier optimal.
                </p>
              </div>
              <div className="flex-1 flex justify-center">
                <RotatingCirclesSVG />
              </div>
            </div>
          </div>

          {/* Card 2 — Collecte */}
          <div className="protocole-card sticky top-8 bg-[#2A2A35] rounded-[3rem] border border-[#2A2A35]/50 p-8 md:p-12 z-20">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="flex-1">
                <span className="font-[family-name:var(--font-jetbrains)] text-[#C9A84C] text-sm">
                  02
                </span>
                <h3 className="font-[family-name:var(--font-inter)] text-2xl md:text-3xl tracking-[-0.02em] text-[#FAF8F5] mt-2 mb-4">
                  Collecte
                </h3>
                <p className="text-[#FAF8F5]/50 leading-relaxed">
                  Un coursier vérifié arrive en 15 minutes. Colis scanné et assuré.
                </p>
              </div>
              <div className="flex-1 flex justify-center">
                <ScanningGridSVG />
              </div>
            </div>
          </div>

          {/* Card 3 — Livraison */}
          <div className="protocole-card sticky top-8 bg-[#2A2A35] rounded-[3rem] border border-[#2A2A35]/50 p-8 md:p-12 z-30">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="flex-1">
                <span className="font-[family-name:var(--font-jetbrains)] text-[#C9A84C] text-sm">
                  03
                </span>
                <h3 className="font-[family-name:var(--font-inter)] text-2xl md:text-3xl tracking-[-0.02em] text-[#FAF8F5] mt-2 mb-4">
                  Livraison
                </h3>
                <p className="text-[#FAF8F5]/50 leading-relaxed">
                  Acheminement optimal, suivi en temps réel, confirmation instantanée.
                </p>
              </div>
              <div className="flex-1 flex justify-center">
                <ECGWaveformSVG />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          F. TARIFICATION — 3-Tier Pricing
          ═══════════════════════════════════════════ */}
      <section
        ref={tarifsRef}
        id="tarifs"
        className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <p className="text-[#C9A84C] text-sm uppercase tracking-widest font-[family-name:var(--font-jetbrains)] mb-3">
            Tarifs
          </p>
          <h2 className="font-[family-name:var(--font-inter)] text-3xl md:text-4xl tracking-[-0.02em] text-[#FAF8F5]">
            Un prix pour chaque besoin
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-center max-w-5xl mx-auto">
          {/* Essentiel */}
          <div className="pricing-card bg-[#2A2A35] rounded-[2rem] border border-[#2A2A35]/50 p-8 flex flex-col lift-hover">
            <h3 className="font-[family-name:var(--font-inter)] text-xl tracking-[-0.02em] text-[#FAF8F5] mb-1">
              Essentiel
            </h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="font-[family-name:var(--font-jetbrains)] text-3xl text-[#C9A84C]">
                1 500
              </span>
              <span className="text-[#FAF8F5]/40 text-sm">FCFA</span>
            </div>
            <Separator className="bg-[#2A2A35] mb-6" />
            <ul className="flex flex-col gap-3 mb-8 flex-1">
              {[
                'Livraison sous 4-6h',
                'Communes centrales',
                'Suivi en temps réel',
                'Assurance basique',
              ].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[#FAF8F5]/60">
                  <CheckCircle className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <MagneticButton
              onClick={() => openDialog('Essentiel')}
              className="border border-[#C9A84C]/30 text-[#C9A84C] px-6 py-3 text-sm w-full justify-center"
              bgSlideColor="#C9A84C"
            >
              Choisir
            </MagneticButton>
          </div>

          {/* Performance (highlighted) */}
          <div className="pricing-card bg-[#2A2A35] rounded-[2rem] border-2 border-[#C9A84C] p-8 flex flex-col relative scale-[1.03] shadow-[0_0_40px_rgba(201,168,76,0.15)] lift-hover">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge className="bg-[#C9A84C] text-[#0D0D12] border-none px-4 py-1 text-xs font-semibold">
                Populaire
              </Badge>
            </div>
            {/* Gradient accent at top */}
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-[2rem] bg-gradient-to-r from-[#C9A84C]/0 via-[#C9A84C] to-[#C9A84C]/0" />
            <h3 className="font-[family-name:var(--font-inter)] text-xl tracking-[-0.02em] text-[#FAF8F5] mb-1">
              Performance
            </h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="font-[family-name:var(--font-jetbrains)] text-3xl text-[#C9A84C]">
                3 000
              </span>
              <span className="text-[#FAF8F5]/40 text-sm">FCFA</span>
            </div>
            <Separator className="bg-[#2A2A35] mb-6" />
            <ul className="flex flex-col gap-3 mb-8 flex-1">
              {[
                'Livraison en moins de 2h',
                'Toutes communes d\'Abidjan',
                'Suivi temps réel',
                'Assurance renforcée',
                'Support prioritaire',
              ].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[#FAF8F5]/60">
                  <CheckCircle className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <MagneticButton
              onClick={() => openDialog('Performance')}
              className="bg-[#C9A84C] text-[#0D0D12] px-6 py-3 text-sm w-full justify-center font-semibold"
              bgSlideColor="#FAF8F5"
            >
              Choisir
            </MagneticButton>
          </div>

          {/* Entreprise */}
          <div className="pricing-card bg-[#2A2A35] rounded-[2rem] border border-[#2A2A35]/50 p-8 flex flex-col lift-hover">
            <h3 className="font-[family-name:var(--font-inter)] text-xl tracking-[-0.02em] text-[#FAF8F5] mb-1">
              Entreprise
            </h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="font-[family-name:var(--font-jetbrains)] text-3xl text-[#C9A84C]">
                5 500
              </span>
              <span className="text-[#FAF8F5]/40 text-sm">FCFA</span>
            </div>
            <Separator className="bg-[#2A2A35] mb-6" />
            <ul className="flex flex-col gap-3 mb-8 flex-1">
              {[
                'Livraison en moins de 1h',
                'Coursier dédié',
                'Facturation mensuelle',
                'API intégration',
                'Assurance complète',
              ].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[#FAF8F5]/60">
                  <CheckCircle className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <MagneticButton
              onClick={() => openDialog('Entreprise')}
              className="border border-[#C9A84C]/30 text-[#C9A84C] px-6 py-3 text-sm w-full justify-center"
              bgSlideColor="#C9A84C"
            >
              Choisir
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          G. CTA BANNER
          ═══════════════════════════════════════════ */}
      <section
        ref={ctaBannerRef}
        className="py-20 md:py-28 px-6 md:px-12 bg-[#C9A84C]"
      >
        <div className="cta-banner-content max-w-4xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl text-[#0D0D12] leading-tight mb-4">
            Prêt à livrer vos colis en un éclair ?
          </h2>
          <p className="text-[#0D0D12]/60 text-base md:text-lg mb-8 max-w-xl mx-auto">
            Rejoignez des milliers de clients satisfaits à Abidjan qui font
            confiance à OgouExpress.
          </p>
          <MagneticButton
            onClick={() => openDialog()}
            className="bg-[#0D0D12] text-[#FAF8F5] px-8 py-4 text-base font-semibold"
            bgSlideColor="#2A2A35"
          >
            Commander maintenant
            <ArrowRight className="w-5 h-5" />
          </MagneticButton>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          H. FOOTER
          ═══════════════════════════════════════════ */}
      <footer
        ref={footerRef}
        className="bg-[#0D0D12] rounded-t-[4rem] border-t border-[#2A2A35]/30 pt-16 pb-8 px-6 md:px-12"
      >
        <div className="footer-content max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div>
              <h4 className="font-[family-name:var(--font-inter)] text-xl font-bold text-[#C9A84C] tracking-[-0.02em] mb-3">
                OgouExpress
              </h4>
              <p className="text-[#FAF8F5]/40 text-sm leading-relaxed">
                La livraison rapide et fiable à Abidjan. Vitesse fulgurante,
                précision absolue, fiabilité sans faille.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h5 className="font-[family-name:var(--font-inter)] text-sm font-semibold text-[#FAF8F5] tracking-[-0.02em] mb-4">
                Navigation
              </h5>
              <ul className="flex flex-col gap-2">
                {['Fonctionnalités', 'Protocole', 'Tarifs'].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-[#FAF8F5]/40 text-sm hover:text-[#C9A84C] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h5 className="font-[family-name:var(--font-inter)] text-sm font-semibold text-[#FAF8F5] tracking-[-0.02em] mb-4">
                Contact
              </h5>
              <ul className="flex flex-col gap-3">
                <li className="flex items-center gap-2 text-[#FAF8F5]/40 text-sm">
                  <Phone className="w-4 h-4 text-[#C9A84C]" />
                  +225 07 00 00 00
                </li>
                <li className="flex items-center gap-2 text-[#FAF8F5]/40 text-sm">
                  <Mail className="w-4 h-4 text-[#C9A84C]" />
                  contact@ogouexpress.ci
                </li>
                <li className="flex items-center gap-2 text-[#FAF8F5]/40 text-sm">
                  <MapPin className="w-4 h-4 text-[#C9A84C]" />
                  Abidjan, Côte d&apos;Ivoire
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h5 className="font-[family-name:var(--font-inter)] text-sm font-semibold text-[#FAF8F5] tracking-[-0.02em] mb-4">
                Légal
              </h5>
              <ul className="flex flex-col gap-2">
                {['Conditions d\'utilisation', 'Politique de confidentialité', 'Mentions légales'].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-[#FAF8F5]/40 text-sm hover:text-[#C9A84C] transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          <Separator className="bg-[#2A2A35]/30 mb-8" />

          {/* Bottom row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {[
                { Icon: Facebook, href: '#' },
                { Icon: Twitter, href: '#' },
                { Icon: Instagram, href: '#' },
                { Icon: Linkedin, href: '#' },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="lift-hover w-9 h-9 rounded-full bg-[#2A2A35] flex items-center justify-center text-[#FAF8F5]/40 hover:text-[#C9A84C] hover:bg-[#2A2A35]/80 transition-colors"
                  aria-label={Icon.displayName}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* System status */}
            <div className="flex items-center gap-2">
              <span className="pulse-dot inline-block w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-[family-name:var(--font-jetbrains)] text-xs text-[#FAF8F5]/40">
                Système Opérationnel
              </span>
            </div>

            <p className="text-[#FAF8F5]/30 text-xs">
              © {new Date().getFullYear()} OgouExpress. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>

      {/* ═══════════════════════════════════════════
          I. CONTACT FORM DIALOG
          ═══════════════════════════════════════════ */}
      <ContactFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        selectedPlan={selectedPlan}
      />
    </>
  );
}
