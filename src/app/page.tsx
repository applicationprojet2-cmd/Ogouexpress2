'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Truck,
  Clock,
  ShieldCheck,
  Package,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Star,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Send,
  Zap,
  Bike,
  Box,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

/* ─── Animation helpers ─── */
function FadeInWhenVisible({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const dirMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 },
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: dirMap[direction].x, y: dirMap[direction].y }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ─── Counter animation ─── */
function AnimatedCounter({ end, suffix = '', duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const increment = end / (duration * 60)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [isInView, end, duration])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

/* ─── Data ─── */
const steps = [
  {
    icon: Package,
    title: 'Passez votre commande',
    description: 'Commandez en ligne ou par téléphone. Indiquez l\'adresse de départ et d\'arrivée à Abidjan.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Bike,
    title: 'Un coursier arrive',
    description: 'Notre coursier le plus proche vient récupérer votre colis en moins de 15 minutes.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: Truck,
    title: 'Livraison express',
    description: 'Votre colis est livré rapidement à destination. Suivez-le en temps réel sur l\'application.',
    color: 'from-blue-600 to-indigo-600',
  },
]

const pricingPlans = [
  {
    name: 'Express',
    price: '3 000',
    unit: 'FCFA',
    description: 'Idéal pour les livraisons urgentes dans les communes centrales.',
    icon: Zap,
    popular: false,
    features: [
      'Livraison en moins de 2h',
      'Communes : Plateau, Cocody, Marcory',
      'Suivi en temps réel',
      'Assurance colis incluse',
      'Support prioritaire',
    ],
  },
  {
    name: 'Premium',
    price: '5 500',
    unit: 'FCFA',
    description: 'Notre offre tout-inclus pour les professionnels et entreprises.',
    icon: Crown,
    popular: true,
    features: [
      'Livraison en moins de 1h',
      'Toutes les communes d\'Abidjan',
      'Suivi en temps réel',
      'Assurance colis renforcée',
      'Coursier dédié',
      'Facturation mensuelle',
      'API intégration disponible',
    ],
  },
  {
    name: 'Économique',
    price: '1 500',
    unit: 'FCFA',
    description: 'Pour les livraisons sans urgence, au meilleur prix.',
    icon: Box,
    popular: false,
    features: [
      'Livraison sous 4h à 6h',
      'Communes : Plateau, Abobo, Yopougon',
      'Suivi en temps réel',
      'Assurance colis basique',
    ],
  },
]

const testimonials = [
  {
    name: 'Aminata Koné',
    role: 'Gérante, Boutique Akwaba',
    avatar: 'AK',
    rating: 5,
    text: 'OgouExpress a transformé notre logistique. Nos clients reçoivent leurs commandes le jour même ! Le service est fiable et les coursiers toujours ponctuels.',
  },
  {
    name: 'Ibrahim Diarra',
    role: 'Entrepreneur, TechHub CI',
    avatar: 'ID',
    rating: 5,
    text: 'En tant que startup, nous avions besoin d\'un partenaire de livraison fiable. OgouExpress est devenu indispensable pour notre activité e-commerce.',
  },
  {
    name: 'Fatou Ouattara',
    role: 'Particulière, Cocody',
    avatar: 'FO',
    rating: 5,
    text: 'J\'utilise OgouExpress chaque semaine pour envoyer des colis à ma famille. L\'application est simple et je peux suivre mes envois en temps réel. Je recommande !',
  },
]

const stats = [
  { value: 50000, suffix: '+', label: 'Colis livrés' },
  { value: 300, suffix: '+', label: 'Coursiers actifs' },
  { value: 98, suffix: '%', label: 'Taux de satisfaction' },
  { value: 15, suffix: ' min', label: 'Temps de réponse' },
]

const navLinks = [
  { href: '#how-it-works', label: 'Comment ça marche' },
  { href: '#pricing', label: 'Tarifs' },
  { href: '#testimonials', label: 'Témoignages' },
  { href: '#contact', label: 'Contact' },
]

/* ─── Crown icon (not in lucide) ─── */
function Crown({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
      <path d="M5 21h14" />
    </svg>
  )
}

/* ─── Page Component ─── */
export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [contactFormOpen, setContactFormOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [formSubmitted, setFormSubmitted] = useState(false)

  const openContactForm = (plan?: string) => {
    setSelectedPlan(plan || null)
    setFormSubmitted(false)
    setContactFormOpen(true)
    setMobileMenuOpen(false)
  }

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormSubmitted(true)
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ═══ NAVBAR ═══ */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-shadow">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-blue-700 tracking-tight">Ogou</span>
                <span className="text-xl font-bold text-blue-500 tracking-tight">Express</span>
              </div>
            </a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 after:transition-all hover:after:w-full"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                variant="ghost"
                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              >
                Se connecter
              </Button>
              <Button
                onClick={() => openContactForm()}
                className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
              >
                Commander
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                ))}
                <Separator className="my-2" />
                <div className="flex flex-col gap-2 pt-2">
                  <Button variant="outline" className="w-full border-blue-200 text-blue-600 hover:bg-blue-50">
                    Se connecter
                  </Button>
                  <Button
                    onClick={() => openContactForm()}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Commander
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ═══ HERO ═══ */}
      <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-100/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
          <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-blue-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text side */}
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 mb-6 px-4 py-1.5 text-sm font-medium">
                  <Zap className="w-3.5 h-3.5 mr-1.5" />
                  Livraison express à Abidjan
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1]"
              >
                Vos colis livrés{' '}
                <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                  en un éclair
                </span>{' '}
                à Abidjan
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 text-lg sm:text-xl text-gray-500 max-w-lg mx-auto lg:mx-0 leading-relaxed"
              >
                OgouExpress, le service de livraison rapide qui fait courir vos colis partout dans la capitale ivoirienne. Rapide, fiable, accessible.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button
                  size="lg"
                  onClick={() => openContactForm()}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all group"
                >
                  Commander maintenant
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 text-lg px-8 py-6"
                >
                  En savoir plus
                  <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-10 flex flex-wrap items-center gap-6 justify-center lg:justify-start text-sm text-gray-400"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-green-500" />
                  <span>Colis assurés</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-500" />
                  <span>Livraison 7j/7</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-500" />
                  <span>Tout Abidjan</span>
                </div>
              </motion.div>
            </div>

            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                {/* Glow behind image */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-sky-400/20 rounded-3xl blur-2xl scale-105" />
                <img
                  src="/hero-illustration.png"
                  alt="Coursier OgouExpress en livraison à Abidjan"
                  className="relative rounded-3xl shadow-2xl shadow-blue-500/10 w-full object-cover"
                />
              </div>

              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Colis livré !</p>
                    <p className="text-xs text-gray-400">Cocody → Plateau · 38 min</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating rating */}
              <motion.div
                initial={{ opacity: 0, x: -20, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
              >
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-gray-900">4.9</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">+2 000 avis clients</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <section className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 py-12 lg:py-16">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTRWMjhIMjR2Mmgxem0tMTItNmgydi0yaC0ydjJ6bTEyIDBoMnYtMmgtMnYyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <FadeInWhenVisible key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-blue-200 font-medium">{stat.label}</p>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge className="bg-blue-50 text-blue-700 border-blue-200 mb-4">Simple et rapide</Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Comment ça marche ?
              </h2>
              <p className="mt-4 text-lg text-gray-500">
                En trois étapes simples, votre colis est livré. Pas de complication, juste de l&apos;efficacité.
              </p>
            </div>
          </FadeInWhenVisible>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-24 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200" />

            {steps.map((step, i) => (
              <FadeInWhenVisible key={step.title} delay={i * 0.2}>
                <div className="relative text-center group">
                  {/* Step number */}
                  <div className="relative inline-flex mb-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <step.icon className="w-9 h-9 text-white" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-sm font-bold text-blue-600 border-2 border-blue-100">
                      {i + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">{step.description}</p>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRICING ═══ */}
      <section id="pricing" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge className="bg-blue-50 text-blue-700 border-blue-200 mb-4">Tarifs transparents</Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Nos offres de livraison
              </h2>
              <p className="mt-4 text-lg text-gray-500">
                Des tarifs clairs, sans frais cachés. Choisissez l&apos;offre adaptée à vos besoins.
              </p>
            </div>
          </FadeInWhenVisible>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-6 items-start">
            {pricingPlans.map((plan, i) => (
              <FadeInWhenVisible key={plan.name} delay={i * 0.15}>
                <Card
                  className={`relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                    plan.popular
                      ? 'border-blue-300 shadow-xl shadow-blue-500/10 scale-[1.02] md:scale-105'
                      : 'border-gray-200 shadow-md hover:border-blue-200'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 to-blue-600" />
                  )}

                  <CardHeader className="pb-4 pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        plan.popular
                          ? 'bg-blue-50 text-blue-600'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        <plan.icon className="w-6 h-6" />
                      </div>
                      {plan.popular && (
                        <Badge className="bg-blue-600 text-white border-0 shadow-md shadow-blue-500/25">
                          Populaire
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{plan.description}</p>
                  </CardHeader>

                  <CardContent className="pb-6">
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                      <span className="text-lg text-gray-400 font-medium">{plan.unit}</span>
                    </div>

                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle2 className={`w-5 h-5 mt-0.5 shrink-0 ${
                            plan.popular ? 'text-blue-500' : 'text-gray-400'
                          }`} />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="pb-6">
                    <Button
                      onClick={() => openContactForm(plan.name)}
                      className={`w-full py-6 text-base font-semibold transition-all ${
                        plan.popular
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25'
                          : 'bg-white hover:bg-blue-50 text-blue-600 border border-blue-200 hover:border-blue-300'
                      }`}
                    >
                      Choisir {plan.name}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardFooter>
                </Card>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section id="testimonials" className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge className="bg-blue-50 text-blue-700 border-blue-200 mb-4">Ils nous font confiance</Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Ce que disent nos clients
              </h2>
              <p className="mt-4 text-lg text-gray-500">
                Des milliers de clients satisfaits à Abidjan. Découvrez leurs témoignages.
              </p>
            </div>
          </FadeInWhenVisible>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <FadeInWhenVisible key={t.name} delay={i * 0.15}>
                <Card className="h-full border-gray-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-blue-500/20">
                        {t.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{t.name}</p>
                        <p className="text-sm text-gray-500">{t.role}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex mb-4">
                      {[...Array(t.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                  </CardContent>
                </Card>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTRWMjhIMjR2Mmgxem0tMTItNmgydi0yaC0ydjJ6bTEyIDBoMnYtMmgtMnYyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInWhenVisible>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Prêt à livrer vos colis en un éclair ?
            </h2>
            <p className="mt-6 text-lg text-blue-200 max-w-2xl mx-auto">
              Rejoignez les milliers de clients qui font confiance à OgouExpress chaque jour. Inscription gratuite, livraison garantie.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => openContactForm()}
                className="bg-white text-blue-700 hover:bg-blue-50 text-lg px-10 py-6 shadow-xl font-semibold group"
              >
                Commencer maintenant
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 text-lg px-10 py-6"
              >
                <Phone className="w-5 h-5 mr-2" />
                Nous appeler
              </Button>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer id="contact" className="bg-gray-900 text-gray-300 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-xl font-bold text-white">Ogou</span>
                  <span className="text-xl font-bold text-blue-400">Express</span>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Votre partenaire de livraison rapide à Abidjan. Rapidité, fiabilité et professionnalisme au service de vos colis.
              </p>
              <div className="flex items-center gap-3 mt-6">
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-blue-500 flex items-center justify-center transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-pink-600 flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-blue-700 flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Liens rapides */}
            <div>
              <h4 className="text-white font-semibold mb-4">Liens rapides</h4>
              <ul className="space-y-3">
                {['Accueil', 'Comment ça marche', 'Tarifs', 'Témoignages', 'FAQ'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-semibold mb-4">Nos services</h4>
              <ul className="space-y-3">
                {[
                  'Livraison Express',
                  'Livraison Économique',
                  'Livraison Entreprises',
                  'Course dédiée',
                  'Livraison de documents',
                ].map((service) => (
                  <li key={service}>
                    <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-400">
                    Zone 4, Marcory<br />Abidjan, Côte d&apos;Ivoire
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-400 shrink-0" />
                  <a href="tel:+2250700000000" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                    +225 07 00 00 00 00
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-400 shrink-0" />
                  <a href="mailto:contact@ogouexpress.ci" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                    contact@ogouexpress.ci
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Send className="w-5 h-5 text-blue-400 shrink-0" />
                  <a href="#" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <Separator className="my-10 bg-gray-800" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} OgouExpress. Tous droits réservés.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Mentions légales
              </a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                Politique de confidentialité
              </a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                CGU
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ═══ CONTACT FORM DIALOG ═══ */}
      <Dialog open={contactFormOpen} onOpenChange={setContactFormOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">
              {formSubmitted ? 'Merci pour votre demande !' : 'Commander une livraison'}
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              {formSubmitted
                ? 'Nous vous recontacterons dans les plus brefs délais.'
                : selectedPlan
                  ? `Vous avez choisi l'offre ${selectedPlan}. Remplissez le formulaire ci-dessous et nous vous recontacterons.`
                  : 'Remplissez le formulaire ci-dessous et nous vous recontacterons rapidement.'
              }
            </DialogDescription>
          </DialogHeader>

          {formSubmitted ? (
            <div className="py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              </div>
              <p className="text-lg font-semibold text-gray-900 mb-2">Demande envoyée avec succès !</p>
              <p className="text-gray-500 mb-6">
                Notre équipe vous contactera dans les 30 prochaines minutes pour confirmer votre livraison.
              </p>
              <Button
                onClick={() => {
                  setContactFormOpen(false)
                  setFormSubmitted(false)
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Fermer
              </Button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-5">
              {selectedPlan && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                    <Package className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-blue-900">Offre {selectedPlan}</p>
                    <p className="text-sm text-blue-600">
                      {pricingPlans.find(p => p.name === selectedPlan)?.price} FCFA
                    </p>
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prénom *</Label>
                  <Input id="firstName" placeholder="Aminata" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nom *</Label>
                  <Input id="lastName" placeholder="Koné" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone *</Label>
                <Input id="phone" type="tel" placeholder="+225 07 XX XX XX XX" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="votre@email.com" />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pickup">Adresse de départ *</Label>
                  <Input id="pickup" placeholder="Ex: Cocody Riviera" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="delivery">Adresse d'arrivée *</Label>
                  <Input id="delivery" placeholder="Ex: Plateau Avenue" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message (optionnel)</Label>
                <Textarea
                  id="message"
                  placeholder="Détails sur votre colis, instructions spéciales..."
                  rows={3}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-base font-semibold shadow-lg shadow-blue-500/25"
              >
                Envoyer ma demande
                <Send className="w-4 h-4 ml-2" />
              </Button>

              <p className="text-xs text-gray-400 text-center">
                En soumettant ce formulaire, vous acceptez notre politique de confidentialité.
              </p>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
