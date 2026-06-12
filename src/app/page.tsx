// src/app/page.tsx
"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Star,
  Search,
  Calendar,
  GraduationCap,
  TrendingUp,
  Users,
  Clock,
  Globe,
  DollarSign,
  Shield,
  CheckCircle,
  Menu,
  X,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Sparkles,
  Baby,
  User,
  PersonStanding,
  BookMarked,
  Languages,
  Scroll,
  BookText,
  XCircle,
  Filter,
  Lock,
  Headphones,
  Award,
  BadgeCheck,
} from "lucide-react";

/* ============================================================
   INLINE COMPONENTS
   ============================================================ */
function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white rounded-2xl shadow-sm border border-[#D1E7DE] overflow-hidden ${className}`}>{children}</div>;
}

function CardContent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

function BadgeInline({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${className}`}>{children}</span>;
}

/* ============================================================
   HOOKS
   ============================================================ */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); observer.unobserve(el); } }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function AnimatedCounter({ target, duration = 2000, suffix = "" }: { target: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated.current) {
        hasAnimated.current = true;
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const p = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setCount(Math.floor(eased * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-[#C9A84C] text-[#C9A84C]" : "text-gray-300"}`} />
      ))}
    </div>
  );
}

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 40); window.addEventListener("scroll", onScroll); return () => window.removeEventListener("scroll", onScroll); }, []);
  const navLinks = [
    { label: "Accueil", href: "#hero" },
    { label: "Matières", href: "#subjects" },
    { label: "Fonctionnement", href: "#how-it-works" },
    { label: "Tarifs", href: "#pricing" },
    { label: "Tuteurs", href: "#teachers" },
    { label: "Contact", href: "#footer" },
  ];
  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "navbar-scrolled py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3">
            <div className={`flex items-center justify-center rounded-xl transition-all duration-300 ${scrolled ? 'bg-[#C9A84C]/20 p-1.5' : 'bg-white/10 p-1.5'}`}>
              <Image src="/logo.png" alt="Irtaqii" width={64} height={64} className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 object-contain" />
            </div>
            <span className="text-white font-bold text-lg sm:text-xl tracking-[0.2em] drop-shadow-lg" style={{ fontFamily: 'Cinzel, serif', textShadow: '0 0 8px rgba(201,168,76,0.4), 0 2px 4px rgba(0,0,0,0.3)' }}>IRTAQII</span>
          </a>
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-white/80 hover:text-[#C9A84C] text-sm font-medium transition-colors duration-300">{link.label}</a>
            ))}
            <Button className="gold-btn text-[#08382D] font-bold px-6 py-2 rounded-full text-sm border-0">Réserver mon premier cours</Button>
          </div>
          <button className="lg:hidden text-white p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>
      <div className={`fixed inset-0 z-40 bg-[#08382D]/98 backdrop-blur-xl transition-transform duration-500 lg:hidden ${mobileOpen ? "mobile-menu-open" : "mobile-menu-closed translate-x-full"}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8 pt-20">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-white text-2xl font-medium hover:text-[#C9A84C] transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>{link.label}</a>
          ))}
          <Button className="gold-btn text-[#08382D] font-bold px-10 py-4 rounded-full text-lg mt-4 border-0" onClick={() => setMobileOpen(false)}>Réserver mon premier cours</Button>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   HERO
   ============================================================ */
function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(165deg, #08382D 0%, #0F5A47 40%, #0A4A3A 70%, #08382D 100%)' }}>
      <div className="absolute inset-0 geometric-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.3) 0%, transparent 70%)' }} />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="absolute rounded-full bg-[#C9A84C]/10" style={{ width: `${4 + Math.random() * 8}px`, height: `${4 + Math.random() * 8}px`, left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animation: `float ${4 + Math.random() * 4}s ease-in-out ${Math.random() * 3}s infinite` }} />
        ))}
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-28 sm:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-6 sm:mb-8 flex justify-center lg:justify-start">
              <Image src="/logo.png" alt="Irtaqii" width={300} height={300} className="w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] lg:w-[280px] lg:h-[280px] object-contain animate-float drop-shadow-2xl" priority />
            </div>
            <p className="text-[#E8D5A3] text-xs sm:text-sm tracking-[0.3em] uppercase mb-4 font-medium">From Letters to Light</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] text-white font-bold leading-tight mb-4 sm:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Apprenez le Coran avec des <span className="text-[#C9A84C]">tuteurs vérifiés</span>,<br className="hidden sm:block" /> en <span className="italic">direct</span>, depuis chez vous
            </h1>
            <p className="text-white/70 text-base sm:text-lg md:text-xl max-w-xl mb-8 sm:mb-10">
              Du premier alphabet à la mémorisation complète. Un accompagnement personnalisé pour chaque âge, chaque niveau.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 mb-10">
              <Button className="gold-btn animate-pulse-subtle text-[#08382D] font-bold px-8 sm:px-10 py-5 sm:py-6 rounded-full text-base sm:text-lg border-0 shadow-xl shadow-[#C9A84C]/30">
                <Sparkles className="w-5 h-5 mr-2" /> Réserver mon premier cours
              </Button>
              <Button variant="outline" className="outline-btn border-2 border-white/40 text-white bg-transparent font-medium px-8 sm:px-10 py-5 sm:py-6 rounded-full text-base sm:text-lg">
                <GraduationCap className="w-5 h-5 mr-2" /> Je suis tuteur
              </Button>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
              {[{ icon: Shield, text: "Tuteurs vérifiés" }, { icon: CheckCircle, text: "Paiement sécurisé" }, { icon: Heart, text: "Satisfaction garantie" }].map((badge) => (
                <div key={badge.text} className="trust-badge relative z-30 flex items-center gap-2 text-white/70 text-sm bg-white/5 rounded-full px-4 py-2 border border-white/10">
                  <badge.icon className="w-4 h-4 text-[#C9A84C]" /><span>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <div className="bg-white rounded-3xl shadow-2xl p-6 w-[360px] rotate-3 hover:rotate-0 transition-transform duration-500 border border-[#D1E7DE]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0F5A47] to-[#C9A84C] flex items-center justify-center text-white font-bold text-xl">AK</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-[#1A1A1A]">Teacher Ahmed</h4>
                    <BadgeCheck className="w-4 h-4 text-green-500" />
                  </div>
                  <div className="flex items-center gap-1 text-sm text-[#5A7A6F]">
                    <Star className="w-3.5 h-3.5 fill-[#C9A84C] text-[#C9A84C]" />
                    <span className="font-bold text-[#1A1A1A]">4.9</span>
                    <span>(47 avis)</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                <BadgeInline className="bg-[#DFF3EC] text-[#0F5A47]">Tajwid</BadgeInline>
                <BadgeInline className="bg-[#F9F7F2] text-[#5A7A6F]">Arabe</BadgeInline>
                <BadgeInline className="bg-[#F9F7F2] text-[#5A7A6F]">Français</BadgeInline>
                <BadgeInline className="bg-[#C9A84C]/15 text-[#8B6F1E] font-bold"><Award className="w-3 h-3 mr-1" />Top Tutor</BadgeInline>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#5A7A6F] mb-2">
                <MapPin className="w-4 h-4" /> Maroc
              </div>
              <div className="flex items-center gap-2 text-sm text-green-600 font-medium mb-5">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Disponible aujourd'hui
              </div>
              <Button className="w-full gold-btn text-[#08382D] font-bold py-4 rounded-xl text-base border-0 flex items-center justify-center gap-2">
                <Calendar className="w-4 h-4" /> Réserver <span className="font-normal">|</span> <span className="text-[#08382D]">$15/h</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80V40C240 80 480 0 720 20C960 40 1200 80 1440 40V80H0Z" fill="#F9F7F2" />
        </svg>
      </div>
    </section>
  );
}

/* ============================================================
   SOCIAL PROOF
   ============================================================ */
function SocialProofSection() {
  const ref = useScrollReveal();
  return (
    <section ref={ref} className="scroll-reveal bg-[#F9F7F2] py-10 sm:py-14 border-b border-[#D1E7DE]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 items-center">
        <div className="flex items-center justify-center gap-2">
          <div className="flex"><Star className="w-5 h-5 fill-[#C9A84C] text-[#C9A84C]" /><Star className="w-5 h-5 fill-[#C9A84C] text-[#C9A84C]" /><Star className="w-5 h-5 fill-[#C9A84C] text-[#C9A84C]" /><Star className="w-5 h-5 fill-[#C9A84C] text-[#C9A84C]" /><Star className="w-5 h-5 fill-[#C9A84C] text-[#C9A84C]" /></div>
          <span className="text-[#1A1A1A] font-bold text-lg">4.9/5</span>
        </div>
        <div className="text-center"><span className="text-[#0F5A47] font-bold text-xl"><AnimatedCounter target={1247} /></span><p className="text-[#5A7A6F] text-sm">cours donnés</p></div>
        <div className="text-center"><span className="text-[#0F5A47] font-bold text-xl"><AnimatedCounter target={180} suffix="+" /></span><p className="text-[#5A7A6F] text-sm">tuteurs actifs</p></div>
        <div className="text-center"><span className="text-[#0F5A47] font-bold text-xl"><AnimatedCounter target={32} /></span><p className="text-[#5A7A6F] text-sm">pays</p></div>
      </div>
    </section>
  );
}

/* ============================================================
   POUR QUI
   ============================================================ */
function PourQuiSection() {
  const ref = useScrollReveal();
  const cards = [
    { icon: Baby, title: "Pour les Enfants", quote: "\"Mon fils a mémorisé Juz' Amma en 3 mois\"", desc: "Des tuteurs patientes, des méthodes ludiques, des progrès visibles chaque semaine. L'apprentissage devient un moment de joie.", age: "5 - 12 ans", color: "#C9A84C" },
    { icon: User, title: "Pour les Adolescents", quote: "\"Enfin un prof qui comprend les ados\"", desc: "Des enseignants qui parlent leur langage, des cours dynamiques, et un accompagnement qui respecte leur rythme.", age: "13 - 17 ans", color: "#0F5A47" },
    { icon: PersonStanding, title: "Pour les Adultes", quote: "\"J'ai toujours voulu lire le Coran correctement\"", desc: "Il n'est jamais trop tard. Des cours adaptés à vos contraintes, avec des tuteurs qui comprennent les défis de l'adulte.", age: "18+ ans", color: "#08382D" },
  ];
  return (
    <section className="py-20 sm:py-28 bg-[#F9F7F2] overflow-x-hidden">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Pour toute la famille</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Un chemin pour <span className="text-[#0F5A47]">chacun</span></h2>
          <div className="islamic-divider max-w-xs mx-auto mt-6"><div className="w-2 h-2 rotate-45 border border-[#C9A84C]" /></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((card, i) => (
            <Card key={card.title} className={`for-who-card relative overflow-hidden rounded-2xl ${i === 1 ? 'md:-translate-y-4' : ''}`}>
              <CardContent className="p-6 sm:p-8">
                <div className="for-who-icon w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500" style={{ backgroundColor: `${card.color}15`, color: card.color }}>
                  <card.icon className="w-7 h-7" />
                </div>
                <BadgeInline className="mb-4 bg-[#DFF3EC] text-[#0F5A47] font-medium text-xs">{card.age}</BadgeInline>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-3 mt-3" style={{ fontFamily: 'Playfair Display, serif' }}>{card.title}</h3>
                <p className="text-lg text-[#0F5A47] font-semibold mb-4 leading-relaxed" style={{ fontFamily: 'Playfair Display, serif' }}>{card.quote}</p>
                <p className="text-[#5A7A6F] leading-relaxed text-sm sm:text-base">{card.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   WHY IRTAQII
   ============================================================ */
function WhyIrtaqiiSection() {
  const ref = useScrollReveal();
  const pros = [
    { icon: Shield, text: "Tuteurs vérifiés" },
    { icon: Users, text: "Cours individuels 1-to-1" },
    { icon: Lock, text: "Paiement sécurisé" },
    { icon: TrendingUp, text: "Progression suivie" },
    { icon: Heart, text: "Satisfaction garantie" },
  ];
  const cons = [
    "Horaires fixes",
    "Déplacements obligatoires",
    "Peu de choix de tuteurs",
    "Pas de suivi de progression",
    "Engagement long",
  ];
  return (
    <section className="py-20 sm:py-28 bg-white overflow-x-hidden">
      <div ref={ref} className="scroll-reveal max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Pourquoi nous choisir</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]" style={{ fontFamily: 'Playfair Display, serif' }}>Pourquoi <span className="text-[#0F5A47]">Irtaqii</span> ?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          <div className="bg-[#DFF3EC]/40 rounded-2xl p-6 sm:p-8 border border-[#D1E7DE]">
            <h3 className="text-lg font-bold text-[#0F5A47] mb-6 flex items-center gap-2"><CheckCircle className="w-5 h-5" /> Avec Irtaqii</h3>
            <div className="space-y-4">
              {pros.map((p) => (
                <div key={p.text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0F5A47] flex items-center justify-center text-white flex-shrink-0"><p.icon className="w-4 h-4" /></div>
                  <span className="text-[#1A1A1A] font-medium">{p.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-200">
            <h3 className="text-lg font-bold text-[#5A7A6F] mb-6 flex items-center gap-2"><XCircle className="w-5 h-5" /> Ailleurs</h3>
            <div className="space-y-4">
              {cons.map((c) => (
                <div key={c} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-white flex-shrink-0"><X className="w-4 h-4" /></div>
                  <span className="text-[#5A7A6F]">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   HOW IT WORKS
   ============================================================ */
function HowItWorksSection() {
  const ref = useScrollReveal();
  const steps = [
    { icon: Search, title: "Choisir", desc: "Filtres intelligents pour trouver le tuteur idéal selon votre langue, votre fuseau horaire et vos objectifs.", color: "#0F5A47" },
    { icon: Calendar, title: "Réserver", desc: "Un créneau qui marche pour VOUS. Matin, soir, week-end — vous choisissez ce qui convient à votre rythme.", color: "#C9A84C" },
    { icon: GraduationCap, title: "Apprendre", desc: "Cours live 1-to-1 en visioconférence. Interaction réelle, correction en temps réel, progrès immédiat.", color: "#0F5A47" },
    { icon: TrendingUp, title: "Élever", desc: "Votre progression est trackée. Chaque leçon vous rapproche de votre objectif, étape par étape.", color: "#C9A84C" },
  ];
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-[#F9F7F2] relative overflow-hidden">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Comment ça marche</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]" style={{ fontFamily: 'Playfair Display, serif' }}>Votre parcours en <span className="text-[#0F5A47]">4 étapes</span></h2>
        </div>
        <div className="relative">
          <svg className="hidden lg:block absolute top-[60px] left-[12%] right-[12%] w-[76%] h-4 z-0" viewBox="0 0 800 20" preserveAspectRatio="none">
            <line x1="0" y1="10" x2="800" y2="10" stroke="#D1E7DE" strokeWidth="3" strokeDasharray="8 6" className="step-connector" />
          </svg>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 relative z-10">
            {steps.map((step, i) => (
              <div key={step.title} className="flex flex-col items-center text-center group">
                <div className="w-28 h-28 rounded-full flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 shadow-lg" style={{ backgroundColor: `${step.color}12`, border: `3px solid ${step.color}30` }}>
                  <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: `${step.color}18` }}>
                    <step.icon className="w-10 h-10" style={{ color: step.color }} />
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold mb-4" style={{ backgroundColor: step.color }}>{i + 1}</div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>{step.title}</h3>
                <p className="text-[#5A7A6F] leading-relaxed text-sm sm:text-base max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SUBJECTS
   ============================================================ */
function SubjectsSection() {
  const ref = useScrollReveal();
  const subjects = [
    { icon: BookOpen, title: "Quran Reading", desc: "Apprenez à lire le Coran avec la méthode Noorani et les règles de base de la prononciation.", popular: false },
    { icon: Sparkles, title: "Tajwid", desc: "Perfectionnez votre prononciation avec les règles avancées de récitation du Coran.", popular: true },
    { icon: BookText, title: "Tartil", desc: "Maîtrisez l'art de la récitation lente et mélodieuse du Coran avec psalmodie.", popular: false },
    { icon: BookMarked, title: "Hifdh", desc: "Mémorisez le Coran avec une méthode éprouvée et un suivi quotidien personnalisé.", popular: true },
    { icon: Scroll, title: "Sirah", desc: "Découvrez la vie du Prophète, ses enseignements et leur application dans notre quotidien.", popular: false },
    { icon: Languages, title: "Arabe", desc: "De l'alphabet à la conversation — maîtrisez la langue du Coran étape par étape.", popular: false },
  ];
  return (
    <section id="subjects" className="py-20 sm:py-28 bg-white overflow-x-hidden">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Notre programme</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Ce que vous pouvez <span className="text-[#0F5A47]">apprendre</span></h2>
          <p className="text-[#5A7A6F] max-w-xl mx-auto text-base sm:text-lg">Six matières, un objectif : vous rapprocher du Livre d'Allah avec excellence.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {subjects.map((subject) => {
            const IconComp = subject.icon;
            return (
              <Card key={subject.title} className="subject-card relative bg-white border border-[#D1E7DE] rounded-2xl overflow-hidden cursor-pointer group">
                {subject.popular && <BadgeInline className="absolute top-4 right-4 bg-[#C9A84C] text-[#08382D] font-bold text-xs px-3 py-1 z-10">Populaire</BadgeInline>}
                <CardContent className="p-6 sm:p-8">
                  <div className="subject-icon w-14 h-14 rounded-xl bg-[#DFF3EC] flex items-center justify-center mb-5 text-[#0F5A47] transition-all duration-500">
                    <IconComp className="w-7 h-7" />
                  </div>
                  <h3 className="subject-title text-xl font-bold text-[#1A1A1A] mb-3 transition-colors duration-500" style={{ fontFamily: 'Playfair Display, serif' }}>{subject.title}</h3>
                  <p className="subject-desc text-[#5A7A6F] text-sm sm:text-base leading-relaxed transition-colors duration-500">{subject.desc}</p>
                  <div className="mt-5 flex items-center gap-2 text-[#0F5A47] font-medium text-sm group-hover:text-[#C9A84C] transition-colors">
                    <span>En savoir plus</span><ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   MEET OUR TEACHERS — with flags + badges
   ============================================================ */
function MeetOurTeachersSection() {
  const ref = useScrollReveal();
  const tutors = [
    { name: "Ahmed K.", flag: "MA", country: "Maroc", subject: "Tajwid", langs: "Arabe / Français", price: 15, initials: "AK", color: "#0F5A47", rating: 4.9, native: true, children: false },
    { name: "Fatima Z.", flag: "FR", country: "France", subject: "Hifdh", langs: "Français / Anglais", price: 22, initials: "FZ", color: "#C9A84C", rating: 4.8, native: false, children: true },
    { name: "Omar H.", flag: "CA", country: "Canada", subject: "Sirah", langs: "Anglais / Arabe", price: 25, initials: "OH", color: "#08382D", rating: 5.0, native: true, children: false },
    { name: "Youssef A.", flag: "GB", country: "UK", subject: "Tartil", langs: "Anglais / Arabe", price: 20, initials: "YA", color: "#0F5A47", rating: 4.9, native: true, children: true },
  ];
  const flagEmoji: Record<string, string> = { MA: "\uD83C\uDDF2\uD83C\uDDE6", FR: "\uD83C\uDDEB\uD83C\uDDF7", CA: "\uD83C\uDDE8\uD83C\uDDE6", GB: "\uD83C\uDDEC\uD83C\uDDE7", EG: "\uD83C\uDDEA\uD83C\uDDEC", JO: "\uD83C\uDDEF\uD83C\uDDF4", US: "\uD83C\uDDFA\uD83C\uDDF8" };
  return (
    <section id="teachers" className="py-20 sm:py-28 bg-[#F9F7F2] overflow-x-hidden">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Notre communauté</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Rencontrez nos <span className="text-[#0F5A47]">tuteurs</span></h2>
          <p className="text-[#5A7A6F] max-w-xl mx-auto text-base sm:text-lg">Des enseignants qualifiés, vérifiés et passionnés répartis dans le monde entier.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tutors.map((t) => (
            <Card key={t.name} className="for-who-card rounded-2xl overflow-hidden">
              <CardContent className="p-5 sm:p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: t.color }}>{t.initials}</div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A]">{t.name}</h4>
                    <p className="text-[#5A7A6F] text-sm flex items-center gap-1"><MapPin className="w-3 h-3" />{flagEmoji[t.flag] || ""} {t.country}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  <BadgeInline className="bg-green-100 text-green-700"><CheckCircle className="w-3 h-3 mr-1" />Vérifié</BadgeInline>
                  {(t.rating ?? 0) >= 4.8 && <BadgeInline className="bg-[#C9A84C]/15 text-[#8B6F1E]"><Award className="w-3 h-3 mr-1" />Top Tutor</BadgeInline>}
                  {t.native && <BadgeInline className="bg-[#DFF3EC] text-[#0F5A47]">Arabe Native</BadgeInline>}
                  {t.children && <BadgeInline className="bg-pink-100 text-pink-700">Children Specialist</BadgeInline>}
                </div>
                <BadgeInline className="mb-3 bg-[#DFF3EC] text-[#0F5A47] font-medium text-xs">{t.subject}</BadgeInline>
                <p className="text-[#5A7A6F] text-sm mb-4">{t.langs}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#C9A84C] font-bold text-xl">${t.price}<span className="text-sm text-[#5A7A6F] font-normal">/h</span></span>
                  <Button variant="outline" className="text-[#0F5A47] border-[#0F5A47] hover:bg-[#0F5A47] hover:text-white rounded-full text-xs px-4 py-2">Voir profil</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TESTIMONIALS
   ============================================================ */
function TestimonialsSection() {
  const ref = useScrollReveal();
  const testimonials = [
    { name: "Fatima B.", location: "Paris, France", months: "8 mois", text: "My son completed Juz' Amma in 8 months. Sheikh Ahmed is incredibly patient." },
    { name: "Mohammed K.", location: "London, UK", months: "6 mois", text: "After 10 years of trying, I finally understand Tajwid properly." },
    { name: "Sarah M.", location: "Toronto, Canada", months: "1 an", text: "My daughter looks forward to her lessons every week. Best investment." },
    { name: "Aisha R.", location: "New York, USA", months: "3 mois", text: "I was skeptical about online Quran learning. Irtaqii changed my mind." },
  ];
  return (
    <section className="py-20 sm:py-28 bg-white overflow-x-hidden">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Témoignages</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]" style={{ fontFamily: 'Playfair Display, serif' }}>Ils nous font <span className="text-[#0F5A47]">confiance</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {testimonials.map((t) => (
            <Card key={t.name} className="rounded-2xl border border-[#D1E7DE]">
              <CardContent className="p-6 sm:p-8">
                <StarRating rating={5} />
                <p className="text-[#1A1A1A] mt-5 mb-6 leading-relaxed text-base">{t.text}</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0F5A47] to-[#C9A84C] flex items-center justify-center text-white font-bold text-lg">{t.name.charAt(0)}</div>
                  <div>
                    <p className="font-semibold text-[#1A1A1A] text-sm">{t.name} <span className="text-[#5A7A6F] font-normal">- {t.location}</span></p>
                    <p className="text-[#C9A84C] text-xs font-medium">{t.months}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PRICING — Parent-friendly language + badge
   ============================================================ */
function PricingSection() {
  const ref = useScrollReveal();
  const plans = [
    { name: "Premier cours", duration: "30 min", price: "$15", desc: "Parfait pour tester.", features: ["1 cours de 30 min", "Tuteur vérifié", "Support par chat"], recommended: false },
    { name: "Cours individuel 60 min", duration: "60 min", price: "$25", desc: "Parfait pour tester.", features: ["1 cours de 60 min", "Tuteur vérifié", "Support prioritaire", "Feedback détaillé"], recommended: true },
    { name: "Pack Famille", duration: "5 leçons + bonus", price: "$100", desc: "5 leçons + bonus pour votre famille.", features: ["5 leçons de 60 min", "1 leçon bonus offerte", "Tous les tuteurs", "Support prioritaire", "Progression trackée"], recommended: false },
  ];
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-[#F9F7F2] overflow-x-hidden">
      <div ref={ref} className="scroll-reveal max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Tarifs transparents</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Investissez dans votre <span className="text-[#0F5A47]">Akhira</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
          {plans.map((plan) => (
            <Card key={plan.name} className={`relative bg-white rounded-2xl overflow-hidden ${plan.recommended ? 'pricing-recommended' : 'card-lift'}`}>
              {plan.recommended && <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-[#C9A84C] to-[#E8D5A3] text-[#08382D] text-center py-2 text-sm font-bold">Le plus choisi par les familles</div>}
              <CardContent className={`p-6 sm:p-8 ${plan.recommended ? 'pt-14' : ''}`}>
                <p className="text-[#5A7A6F] text-sm font-medium mb-1">{plan.duration}</p>
                <h3 className="text-2xl font-bold text-[#1A1A1A] mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-3"><span className="text-4xl sm:text-5xl font-bold text-[#0F5A47]">{plan.price}</span></div>
                <p className="text-[#5A7A6F] text-sm mb-5">{plan.desc}</p>
                <ul className="space-y-2.5 mb-7">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-[#1A1A1A]"><CheckCircle className="w-4 h-4 text-[#0F5A47] flex-shrink-0 mt-0.5" /><span>{f}</span></li>
                  ))}
                </ul>
                <Button className={`w-full py-5 rounded-xl font-bold text-base border-0 ${plan.recommended ? 'gold-btn text-[#08382D]' : 'bg-[#08382D] text-white hover:bg-[#0F5A47]'}`}>Choisir ce plan</Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex items-center justify-center gap-2 mt-10 text-[#5A7A6F] text-sm"><Shield className="w-5 h-5 text-[#0F5A47]" /><span>Satisfaction garantie ou remboursé sous 7 jours</span></div>
      </div>
    </section>
  );
}

/* ============================================================
   CONFIGURATOR — 3-step interactive
   ============================================================ */
function CalculatorSection() {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<string | null>(null);
  const [level, setLevel] = useState<string | null>(null);
  const ref = useScrollReveal();

  const goalOptions = [
    { key: "read", label: "Apprendre à lire le Coran", icon: BookOpen },
    { key: "tajwid", label: "Améliorer mon Tajwid", icon: Sparkles },
    { key: "hifdh", label: "Mémoriser le Coran (Hifdh)", icon: BookMarked },
    { key: "arabic", label: "Apprendre l'arabe", icon: Languages },
  ];

  const levelOptions = ["Débutant", "Intermédiaire", "Avancé"];

  const result = useMemo(() => {
    if (!goal || !level) return null;
    const matrix: Record<string, Record<string, { freq: string; duration: string; cost: string }>> = {
      read: { Débutant: { freq: "2 cours/semaine", duration: "6-8 mois", cost: "~$120/mois" }, Intermédiaire: { freq: "2 cours/semaine", duration: "4-6 mois", cost: "~$120/mois" }, Avancé: { freq: "1 cours/semaine", duration: "3-4 mois", cost: "~$60/mois" } },
      tajwid: { Débutant: { freq: "2 cours/semaine", duration: "10-14 mois", cost: "~$200/mois" }, Intermédiaire: { freq: "2 cours/semaine", duration: "6-10 mois", cost: "~$200/mois" }, Avancé: { freq: "1-2 cours/semaine", duration: "4-6 mois", cost: "~$100-200/mois" } },
      hifdh: { Débutant: { freq: "4 cours/semaine", duration: "24-36 mois", cost: "~$400/mois" }, Intermédiaire: { freq: "4 cours/semaine", duration: "18-24 mois", cost: "~$400/mois" }, Avancé: { freq: "3-4 cours/semaine", duration: "12-18 mois", cost: "~$300-400/mois" } },
      arabic: { Débutant: { freq: "2 cours/semaine", duration: "8-12 mois", cost: "~$120/mois" }, Intermédiaire: { freq: "2 cours/semaine", duration: "6-8 mois", cost: "~$120/mois" }, Avancé: { freq: "1-2 cours/semaine", duration: "4-6 mois", cost: "~$60-120/mois" } },
    };
    return matrix[goal]?.[level] || null;
  }, [goal, level]);

  return (
    <section className="py-20 sm:py-28 bg-[#F9F7F2] overflow-x-hidden">
      <div ref={ref} className="scroll-reveal max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Simulateur</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>Quel est votre <span className="text-[#0F5A47]">objectif</span> ?</h2>
        <p className="text-[#5A7A6F] mb-10">3 questions, un plan personnalisé.</p>

        {step >= 1 && (
          <div className="mb-10 animate-fade-in-up">
            <h3 className="text-lg font-bold text-[#1A1A1A] mb-5">1. Quel est votre objectif ?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {goalOptions.map((g) => (
                <button key={g.key} onClick={() => { setGoal(g.key); setStep(2); setLevel(null); }} className={`flex items-center gap-3 px-5 py-4 rounded-xl border-2 text-left transition-all ${goal === g.key ? 'border-[#0F5A47] bg-[#0F5A47]/5' : 'border-[#D1E7DE] hover:border-[#0F5A47]'}`}>
                  <g.icon className={`w-5 h-5 ${goal === g.key ? 'text-[#0F5A47]' : 'text-[#5A7A6F]'}`} />
                  <span className="font-medium text-[#1A1A1A]">{g.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step >= 2 && (
          <div className="mb-10 animate-fade-in-up">
            <h3 className="text-lg font-bold text-[#1A1A1A] mb-5">2. Votre niveau ?</h3>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
              {levelOptions.map((l) => (
                <button key={l} onClick={() => { setLevel(l); setStep(3); }} className={`px-6 py-4 rounded-xl border-2 font-medium transition-all ${level === l ? 'border-[#0F5A47] bg-[#0F5A47]/5 text-[#0F5A47]' : 'border-[#D1E7DE] text-[#1A1A1A] hover:border-[#0F5A47]'}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        )}

        {step >= 3 && result && (
          <div className="bg-gradient-to-br from-[#C9A84C]/10 to-[#E8D5A3]/10 border-2 border-[#C9A84C] rounded-2xl p-6 sm:p-8 text-left animate-fade-in-up">
            <h3 className="text-lg font-bold text-[#1A1A1A] mb-5 text-center">3. Nous recommandons</h3>
            <div className="grid grid-cols-3 gap-4 sm:gap-8 mb-6 text-center">
              <div><p className="text-[#5A7A6F] text-sm mb-1">Fréquence</p><p className="font-bold text-[#1A1A1A] text-lg">{result.freq}</p></div>
              <div><p className="text-[#5A7A6F] text-sm mb-1">Durée estimée</p><p className="font-bold text-[#1A1A1A] text-lg">{result.duration}</p></div>
              <div><p className="text-[#5A7A6F] text-sm mb-1">Budget</p><p className="font-bold text-[#C9A84C] text-lg">{result.cost}</p></div>
            </div>
            <div className="text-center">
              <Button className="gold-btn text-[#08382D] font-bold px-8 py-4 rounded-full text-base border-0"><Search className="w-5 h-5 mr-2" /> Voir les tuteurs disponibles</Button>
            </div>
            <button onClick={() => { setStep(1); setGoal(null); setLevel(null); }} className="text-[#5A7A6F] text-sm mt-4 hover:text-[#0F5A47] transition-colors">Recommencer</button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ============================================================
   FIND YOUR TUTOR
   ============================================================ */
function FindYourTutorSection() {
  const ref = useScrollReveal();
  const [subject, setSubject] = useState("all");
  const [lang, setLang] = useState("all");
  const allTutors = [
    { name: "Ahmed K.", country: "Maroc", subject: "Tajwid", lang: "Arabe", price: 15, rating: 4.9, initials: "AK", color: "#0F5A47", native: true, children: false },
    { name: "Fatima Z.", country: "France", subject: "Hifdh", lang: "Français", price: 22, rating: 4.8, initials: "FZ", color: "#C9A84C", native: false, children: true },
    { name: "Omar H.", country: "Canada", subject: "Sirah", lang: "Anglais", price: 25, rating: 5.0, initials: "OH", color: "#08382D", native: true, children: false },
    { name: "Youssef A.", country: "UK", subject: "Tartil", lang: "Anglais", price: 20, initials: "YA", color: "#0F5A47", rating: 4.9, native: true, children: true },
    { name: "Layla M.", country: "Égypte", subject: "Quran Reading", lang: "Arabe", price: 12, rating: 4.7, initials: "LM", color: "#C9A84C", native: true, children: true },
    { name: "Ibrahim S.", country: "USA", subject: "Arabe", lang: "Anglais", price: 28, rating: 4.9, initials: "IS", color: "#08382D", native: true, children: false },
    { name: "Amina B.", country: "Maroc", subject: "Hifdh", lang: "Français", price: 18, rating: 4.8, initials: "AB", color: "#0F5A47", native: true, children: true },
    { name: "Hassan R.", country: "France", subject: "Tajwid", lang: "Arabe", price: 20, rating: 5.0, initials: "HR", color: "#C9A84C", native: true, children: false },
  ];
  const filtered = allTutors.filter(t => (subject === "all" || t.subject === subject) && (lang === "all" || t.lang === lang));
  return (
    <section className="py-20 sm:py-28 bg-white overflow-x-hidden">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Recherche</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Trouvez votre <span className="text-[#0F5A47]">tuteur</span></h2>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A7A6F]" />
            <select value={subject} onChange={(e) => setSubject(e.target.value)} className="pl-10 pr-8 py-3 rounded-xl border border-[#D1E7DE] bg-white text-[#1A1A1A] text-sm appearance-none cursor-pointer focus:border-[#C9A84C] focus:outline-none">
              <option value="all">Toutes matières</option>
              <option value="Quran Reading">Quran Reading</option>
              <option value="Tajwid">Tajwid</option>
              <option value="Tartil">Tartil</option>
              <option value="Hifdh">Hifdh</option>
              <option value="Sirah">Sirah</option>
              <option value="Arabe">Arabe</option>
            </select>
          </div>
          <div className="relative">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A7A6F]" />
            <select value={lang} onChange={(e) => setLang(e.target.value)} className="pl-10 pr-8 py-3 rounded-xl border border-[#D1E7DE] bg-white text-[#1A1A1A] text-sm appearance-none cursor-pointer focus:border-[#C9A84C] focus:outline-none">
              <option value="all">Toutes langues</option>
              <option value="Arabe">Arabe</option>
              <option value="Français">Français</option>
              <option value="Anglais">Anglais</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((t) => (
            <Card key={`${t.name}-${t.country}`} className="for-who-card rounded-2xl overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: t.color }}>{t.initials}</div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A] text-sm">{t.name}</h4>
                    <p className="text-[#5A7A6F] text-xs">{t.country}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <BadgeInline className="bg-green-100 text-green-700"><CheckCircle className="w-3 h-3 mr-1" />Vérifié</BadgeInline>
                  {(t.rating ?? 0) >= 4.8 && <BadgeInline className="bg-[#C9A84C]/15 text-[#8B6F1E]"><Award className="w-3 h-3 mr-1" />Top Tutor</BadgeInline>}
                  {t.native && <BadgeInline className="bg-[#DFF3EC] text-[#0F5A47]">Arabe Native</BadgeInline>}
                  {t.children && <BadgeInline className="bg-pink-100 text-pink-700">Children Specialist</BadgeInline>}
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <BadgeInline className="bg-[#DFF3EC] text-[#0F5A47] text-xs">{t.subject}</BadgeInline>
                  <BadgeInline className="bg-[#F9F7F2] text-[#5A7A6F] text-xs">{t.lang}</BadgeInline>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#C9A84C] font-bold">${t.price}<span className="text-xs text-[#5A7A6F] font-normal">/h</span></span>
                  <span className="flex items-center gap-1 text-sm text-[#1A1A1A]"><Star className="w-3.5 h-3.5 fill-[#C9A84C] text-[#C9A84C]" />{t.rating}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {filtered.length === 0 && <p className="text-center text-[#5A7A6F] mt-8">Aucun tuteur ne correspond à ces filtres.</p>}
      </div>
    </section>
  );
}

/* ============================================================
   TRUST SECTION — Before Footer
   ============================================================ */
function TrustSection() {
  const ref = useScrollReveal();
  const items = [
    { icon: Shield, title: "Satisfaction garantie", desc: "Premier cours satisfait ou remboursé" },
    { icon: Lock, title: "Paiement sécurisé Stripe", desc: "Vos données sont protégées" },
    { icon: BadgeCheck, title: "Tuteurs vérifiés manuellement", desc: "Chaque professeur est approuvé par nous" },
    { icon: Headphones, title: "Support FR / EN / AR", desc: "Une équipe à votre écoute" },
  ];
  return (
    <section className="py-20 sm:py-28 bg-[#F9F7F2] overflow-x-hidden">
      <div ref={ref} className="scroll-reveal max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-16">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Confiance</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]" style={{ fontFamily: 'Playfair Display, serif' }}>Pourquoi les parents nous font <span className="text-[#0F5A47]">confiance</span></h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item) => (
            <div key={item.title} className="text-center p-6 bg-white rounded-2xl border border-[#D1E7DE] card-lift">
              <div className="w-14 h-14 rounded-2xl bg-[#DFF3EC] flex items-center justify-center text-[#0F5A47] mx-auto mb-4">
                <item.icon className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-[#1A1A1A] text-lg mb-2">{item.title}</h4>
              <p className="text-[#5A7A6F] text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   BECOME TUTOR
   ============================================================ */
function BecomeTutorSection() {
  const ref = useScrollReveal();
  const benefits = [
    { icon: DollarSign, title: "75% de commission", desc: "Parmi les plus élevées du marché." },
    { icon: Clock, title: "Horaires flexibles", desc: "Vous choisissez vos disponibilités." },
    { icon: Globe, title: "Élèves du monde entier", desc: "Enseignez à des étudiants de 30+ pays." },
    { icon: TrendingUp, title: "Croissance garantie", desc: "Bonus et visibilité progressifs." },
  ];
  return (
    <section id="become-tutor" className="py-20 sm:py-28 bg-white overflow-x-hidden">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Rejoignez-nous</p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#1A1A1A] mb-4 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>Vous enseignez le Coran ? <span className="text-[#0F5A47]">Rejoignez Irtaqii.</span></h2>
            <p className="text-[#5A7A6F] text-base sm:text-lg mb-8 leading-relaxed">Nous recherchons des tuteurs passionnés pour accompagner nos élèves. Ensemble, éclairons des vies.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {benefits.map((b) => (
                <div key={b.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#DFF3EC] flex items-center justify-center text-[#0F5A47] flex-shrink-0"><b.icon className="w-6 h-6" /></div>
                  <div><h4 className="font-bold text-[#1A1A1A] text-sm mb-1">{b.title}</h4><p className="text-[#5A7A6F] text-xs leading-relaxed">{b.desc}</p></div>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row items-stretch gap-4">
              <Button className="gold-btn text-[#08382D] font-bold px-8 py-5 sm:py-6 rounded-full text-base border-0 flex items-center justify-center">Postuler comme tuteur</Button>
              <Button variant="outline" className="border-2 border-[#0F5A47] text-[#0F5A47] bg-transparent hover:bg-[#0F5A47] hover:text-white font-medium px-8 py-5 sm:py-6 rounded-full text-base transition-all flex items-center justify-center">En savoir plus</Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative bg-gradient-to-br from-[#08382D] to-[#0F5A47] rounded-3xl p-8 sm:p-12 overflow-hidden">
              <div className="geometric-pattern absolute inset-0 opacity-20" />
              <div className="relative z-10 text-center">
                <Image src="/logo.png" alt="Irtaqii" width={100} height={100} className="w-24 h-24 object-contain mx-auto mb-6 opacity-90" />
                <p className="text-white/60 text-sm mb-2">Déjà plus de</p>
                <p className="text-4xl sm:text-5xl font-bold text-[#C9A84C] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}><AnimatedCounter target={180} suffix="+" /></p>
                <p className="text-white font-bold text-lg mb-8">tuteurs actifs dans le monde</p>
                <div className="flex items-center justify-center gap-6 text-white font-bold text-sm">
                  <div className="flex items-center gap-2"><Users className="w-4 h-4 text-[#C9A84C]" /><span>Communauté</span></div>
                  <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-[#C9A84C]" /><span>Vérifié</span></div>
                  <div className="flex items-center gap-2"><Heart className="w-4 h-4 text-[#C9A84C]" /><span>Passion</span></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-[#C9A84C] text-[#08382D] rounded-2xl px-5 py-4 shadow-xl shadow-[#C9A84C]/20">
              <p className="font-bold text-lg">$2,400/mo</p>
              <p className="text-xs opacity-80">revenu moyen tuteur actif</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER — with working links to new pages
   ============================================================ */
function Footer() {
  const footerLinks: Record<string, { label: string; href: string }[]> = {
    Matières: [
      { label: "Quran Reading", href: "#subjects" },
      { label: "Tajwid", href: "#subjects" },
      { label: "Tartil", href: "#subjects" },
      { label: "Hifdh", href: "#subjects" },
      { label: "Sirah", href: "#subjects" },
      { label: "Arabe", href: "#subjects" },
    ],
    Entreprise: [
      { label: "À propos", href: "/about" },
      { label: "Carrières", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Presse", href: "/press" },
    ],
    Aide: [
      { label: "Centre d'aide", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Statut", href: "/status" },
    ],
    Légal: [
      { label: "CGU", href: "/terms" },
      { label: "Confidentialité", href: "/privacy" },
      { label: "Remboursement", href: "/refund-policy" },
      { label: "Sécurité enfants", href: "/child-safety" },
      { label: "Cookies", href: "/cookies" },
    ],
  };
  return (
    <footer id="footer" className="bg-[#08382D] pt-16 sm:pt-20 pb-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 mb-14">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <Image src="/logo.png" alt="Irtaqii" width={100} height={100} className="w-20 h-20 sm:w-24 sm:h-24 object-contain" />
              <span className="text-white font-bold text-xl tracking-[0.2em] drop-shadow-lg" style={{ fontFamily: 'Cinzel, serif', textShadow: '0 0 8px rgba(201,168,76,0.4)' }}>IRTAQII</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">La plateforme moderne d&apos;apprentissage du Coran. Des tuteurs vérifiés, des cours live 1-to-1.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Votre email" className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#C9A84C] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30" />
              <Button className="gold-btn text-[#08382D] font-bold px-5 py-2.5 rounded-full text-sm border-0">OK</Button>
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('#') ? (
                      <a href={link.href} className="text-white/50 hover:text-[#C9A84C] text-sm transition-colors">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} scroll={false} className="text-white/50 hover:text-[#C9A84C] text-sm transition-colors">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
            <p className="text-white/40 text-sm text-center sm:text-left">&copy; 2026 Irtaqii. From Letters to Light.</p>
            <div className="flex items-center gap-5">
              <a href="mailto:contact@irtaqii.com" className="text-white/40 hover:text-[#C9A84C] transition-colors"><Mail className="w-5 h-5" /></a>
              <a href="tel:+13075551234" className="text-white/40 hover:text-[#C9A84C] transition-colors"><Phone className="w-5 h-5" /></a>
              <span className="text-white/40 hover:text-[#C9A84C] transition-colors cursor-pointer"><Globe className="w-5 h-5" /></span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2 text-white/40 text-sm">
              <Lock className="w-4 h-4" />
              <span>Secure payments powered by</span>
              <span className="text-white font-bold">Stripe</span>
            </div>
            <div className="flex items-center gap-2 text-white/40 text-sm">
              <span className="hover:text-[#C9A84C] cursor-pointer transition-colors">FR</span>
              <span>|</span>
              <span className="hover:text-[#C9A84C] cursor-pointer transition-colors">EN</span>
              <span>|</span>
              <span className="hover:text-[#C9A84C] cursor-pointer transition-colors">AR</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
/* ============================================================
   MAIN PAGE
   ============================================================ */
export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#F9F7F2] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <SocialProofSection />
      <PourQuiSection />
      <WhyIrtaqiiSection />
      <HowItWorksSection />
      <SubjectsSection />
      <MeetOurTeachersSection />
      <TestimonialsSection />
      <PricingSection />
      <CalculatorSection />
      <FindYourTutorSection />
      <TrustSection />
      <BecomeTutorSection />
      <Footer />
    </main>
  );
}