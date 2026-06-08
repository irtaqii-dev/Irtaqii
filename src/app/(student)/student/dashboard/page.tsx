// src/app/(student)/dashboard/page.tsx
"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import {
  BookOpen,
  Star,
  Search,
  Calendar,
  GraduationCap,
  TrendingUp,
  Wallet,
  Shield,
  CheckCircle,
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
  FileText,
  ChevronRight,
  Tag,
  Lightbulb,
  ArrowRight,
  MapPin,
  Video,
  RotateCcw,
  X,
  Clock,
  MessageCircle,
  DollarSign,
  Globe,
  Users,
  Mail,
  Phone,
} from "lucide-react";

function Btn({ children, className = "", onClick, variant = "default" }: { children: React.ReactNode; className?: string; onClick?: () => void; variant?: "default" | "outline" }) {
  const base = "inline-flex items-center justify-center rounded-full font-bold transition-all cursor-pointer";
  const styles = variant === "outline" ? "border-2 bg-transparent" : "gold-btn text-[#08382D] border-0";
  return <button onClick={onClick} className={`${base} ${styles} ${className}`}>{children}</button>;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white rounded-2xl shadow-sm border border-[#D1E7DE] overflow-hidden ${className}`}>{children}</div>;
}

function CardContent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

function BadgeInline({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${className}`}>{children}</span>;
}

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
  return <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`w-4 h-4 ${i < rating ? "fill-[#C9A84C] text-[#C9A84C]" : "text-gray-300"}`} />)}</div>;
}

function TutorAvatar({ seed, className = "" }: { seed: string; className?: string }) {
  const gradients: Record<string, string> = { ahmed: "from-[#0F5A47] to-[#1a7a62]", fatima: "from-[#C9A84C] to-[#E8D5A3]", omar: "from-[#08382D] to-[#145A47]" };
  return <div className={`rounded-full bg-gradient-to-br ${gradients[seed] || gradients.ahmed} border-2 border-[#C9A84C] flex items-center justify-center text-white font-bold flex-shrink-0 overflow-hidden ${className}`}><div className="w-full h-full opacity-30 bg-[url('data:image/svg+xml,%3Csvg width=\\'20\\' height=\\'20\\' viewBox=\\'0 0 20 20\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'0.2\\'%3E%3Ccircle cx=\\'3\\' cy=\\'3\\' r=\\'1\\'/%3E%3Ccircle cx=\\'13\\' cy=\\'13\\' r=\\'1\\'/%3E%3C/g%3E%3C/svg%3E')]" /></div>;
}

function HifdhProgress({ current, total }: { current: number; total: number }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2"><span className="font-semibold text-[#1A1A1A] text-sm">Hifdh</span><span className="font-bold text-sm text-[#C9A84C]">{current} / {total} Juz memorises</span></div>
      <div className="flex flex-wrap gap-1 mb-2">{Array.from({ length: total }).map((_, i) => <div key={i} className={`h-2.5 w-2 rounded-sm ${i < current ? "bg-[#C9A84C]" : "bg-[#F9F7F2] border border-[#D1E7DE]"}`} />)}</div>
      <p className="text-[#5A7A6F] text-xs">Derniere lecon : Juz' {current} | Suivant : Juz' {current + 1}</p>
    </div>
  );
}

function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(165deg, #08382D 0%, #0F5A47 40%, #0A4A3A 70%, #08382D 100%)' }}>
      <div className="absolute inset-0 geometric-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.3) 0%, transparent 70%)' }} />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">{Array.from({ length: 12 }).map((_, i) => <div key={i} className="absolute rounded-full bg-[#C9A84C]/10" style={{ width: `${4 + Math.random() * 8}px`, height: `${4 + Math.random() * 8}px`, left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animation: `float ${4 + Math.random() * 4}s ease-in-out ${Math.random() * 3}s infinite` }} />)}</div>
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-28 sm:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-6 sm:mb-8 flex justify-center lg:justify-start">
              <Image src="/logo.png" alt="Irtaqii" width={300} height={300} className="w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] lg:w-[280px] lg:h-[280px] object-contain animate-float drop-shadow-2xl" priority />
            </div>
            <p className="text-[#E8D5A3] text-xs sm:text-sm tracking-[0.3em] uppercase mb-4 font-medium">From Letters to Light</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] text-white font-bold leading-tight mb-4 sm:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>Apprenez le Coran avec des <span className="text-[#C9A84C]">tuteurs verifies</span>,<br className="hidden sm:block" /> en <span className="italic">direct</span>, depuis chez vous</h1>
            <p className="text-white/70 text-base sm:text-lg md:text-xl max-w-xl mb-8 sm:mb-10">Du premier alphabet a la memorisation complete. Un accompagnement personnalise pour chaque age, chaque niveau.</p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 mb-10">
              <Btn className="animate-pulse-subtle px-8 sm:px-10 py-5 sm:py-6 text-base sm:text-lg shadow-xl shadow-[#C9A84C]/30"><Sparkles className="w-5 h-5 mr-2" /> Reserver mon premier cours</Btn>
              <Btn variant="outline" className="border-white/40 text-white hover:border-[#C9A84C] hover:text-[#C9A84C] px-8 sm:px-10 py-5 sm:py-6 text-base sm:text-lg"><GraduationCap className="w-5 h-5 mr-2" /> Je suis tuteur</Btn>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
              {[{ icon: Shield, text: "Tuteurs verifies" }, { icon: CheckCircle, text: "Paiement securise" }, { icon: Heart, text: "Satisfaction garantie" }].map((badge) => (
                <div key={badge.text} className="trust-badge relative z-30 flex items-center gap-2 text-white/70 text-sm bg-white/5 rounded-full px-4 py-2 border border-white/10"><badge.icon className="w-4 h-4 text-[#C9A84C]" /><span>{badge.text}</span></div>
              ))}
            </div>
          </div>
          <div className="hidden lg:flex justify-center items-center">
            <div className="bg-white rounded-3xl shadow-2xl p-6 w-[360px] rotate-3 hover:rotate-0 transition-transform duration-500 border border-[#D1E7DE]">
              <div className="flex items-center gap-3 mb-4">
                <TutorAvatar seed="ahmed" className="w-14 h-14 text-xl" />
                <div className="flex-1">
                  <div className="flex items-center gap-2"><h4 className="font-bold text-[#1A1A1A]">Teacher Ahmed</h4><BadgeCheck className="w-4 h-4 text-green-500" /></div>
                  <div className="flex items-center gap-1 text-sm text-[#5A7A6F]"><Star className="w-3.5 h-3.5 fill-[#C9A84C] text-[#C9A84C]" /><span className="font-bold text-[#1A1A1A]">4.9</span><span>(47 avis)</span></div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4"><BadgeInline className="bg-[#DFF3EC] text-[#0F5A47]">Tajwid</BadgeInline><BadgeInline className="bg-[#F9F7F2] text-[#5A7A6F]">Arabe</BadgeInline><BadgeInline className="bg-[#F9F7F2] text-[#5A7A6F]">Francais</BadgeInline><BadgeInline className="bg-[#C9A84C]/15 text-[#8B6F1E] font-bold"><Award className="w-3 h-3 mr-1" />Top Tutor</BadgeInline></div>
              <div className="flex items-center gap-2 text-sm text-[#5A7A6F] mb-2"><MapPin className="w-4 h-4" /> Maroc</div>
              <div className="flex items-center gap-2 text-sm text-green-600 font-medium mb-5"><div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Disponible aujourd'hui</div>
              <Btn className="w-full py-4 rounded-xl text-base flex items-center justify-center gap-2"><Calendar className="w-4 h-4" /> Reserver <span className="font-normal">|</span> <span>$15/h</span></Btn>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-0 pointer-events-none"><svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full"><path d="M0 80V40C240 80 480 0 720 20C960 40 1200 80 1440 40V80H0Z" fill="#F9F7F2" /></svg></div>
    </section>
  );
}

function SocialProofSection() {
  const ref = useScrollReveal();
  return (
    <section ref={ref} className="scroll-reveal bg-[#F9F7F2] py-10 sm:py-14 border-b border-[#D1E7DE]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
        <div className="flex items-center gap-2"><div className="flex">{[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-[#C9A84C] text-[#C9A84C]" />)}</div><span className="text-[#1A1A1A] font-bold text-lg">4.9/5</span></div>
        <div className="w-px h-8 bg-[#D1E7DE] hidden sm:block" />
        <div className="text-center"><span className="text-[#0F5A47] font-bold text-xl"><AnimatedCounter target={1247} /></span><p className="text-[#5A7A6F] text-sm">cours donnes</p></div>
        <div className="w-px h-8 bg-[#D1E7DE] hidden sm:block" />
        <div className="text-center"><span className="text-[#0F5A47] font-bold text-xl"><AnimatedCounter target={180} suffix="+" /></span><p className="text-[#5A7A6F] text-sm">tuteurs actifs</p></div>
        <div className="w-px h-8 bg-[#D1E7DE] hidden sm:block" />
        <div className="text-center"><span className="text-[#0F5A47] font-bold text-xl"><AnimatedCounter target={32} /></span><p className="text-[#5A7A6F] text-sm">pays</p></div>
      </div>
    </section>
  );
}

function PourQuiSection() {
  const ref = useScrollReveal();
  const cards = [
    { icon: Baby, title: "Pour les Enfants", quote: "\"Mon fils a memorise Juz' Amma en 3 mois\"", desc: "Des tuteurs patientes, des methodes ludiques, des progres visibles chaque semaine. L'apprentissage devient un moment de joie.", age: "5 - 12 ans", color: "#C9A84C" },
    { icon: User, title: "Pour les Adolescents", quote: "\"Enfin un prof qui comprend les ados\"", desc: "Des enseignants qui parlent leur langage, des cours dynamiques, et un accompagnement qui respecte leur rythme.", age: "13 - 17 ans", color: "#0F5A47" },
    { icon: PersonStanding, title: "Pour les Adultes", quote: "\"J'ai toujours voulu lire le Coran correctement\"", desc: "Il n'est jamais trop tard. Des cours adaptes a vos contraintes, avec des tuteurs qui comprennent les defis de l'adulte.", age: "18+ ans", color: "#08382D" },
  ];
  return (
    <section className="py-20 sm:py-28 bg-[#F9F7F2]">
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
                <div className="for-who-icon w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500" style={{ backgroundColor: `${card.color}15`, color: card.color }}><card.icon className="w-7 h-7" /></div>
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

function WhyIrtaqiiSection() {
  const ref = useScrollReveal();
  const pros = [{ icon: Shield, text: "Tuteurs verifies" }, { icon: Users, text: "Cours individuels 1-to-1" }, { icon: Lock, text: "Paiement securise" }, { icon: TrendingUp, text: "Progression suivie" }, { icon: Heart, text: "Satisfaction garantie" }];
  const cons = ["Horaires fixes", "Deplacements obligatoires", "Peu de choix de tuteurs", "Pas de suivi de progression", "Engagement long"];
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div ref={ref} className="scroll-reveal max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20">
          <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Pourquoi nous choisir</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]" style={{ fontFamily: 'Playfair Display, serif' }}>Pourquoi <span className="text-[#0F5A47]">Irtaqii</span> ?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          <div className="bg-[#DFF3EC]/40 rounded-2xl p-6 sm:p-8 border border-[#D1E7DE]">
            <h3 className="text-lg font-bold text-[#0F5A47] mb-6 flex items-center gap-2"><CheckCircle className="w-5 h-5" /> Avec Irtaqii</h3>
            <div className="space-y-4">{pros.map((p) => <div key={p.text} className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-[#0F5A47] flex items-center justify-center text-white flex-shrink-0"><p.icon className="w-4 h-4" /></div><span className="text-[#1A1A1A] font-medium">{p.text}</span></div>)}</div>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-200">
            <h3 className="text-lg font-bold text-[#5A7A6F] mb-6 flex items-center gap-2"><XCircle className="w-5 h-5" /> Ailleurs</h3>
            <div className="space-y-4">{cons.map((c) => <div key={c} className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-white flex-shrink-0"><X className="w-4 h-4" /></div><span className="text-[#5A7A6F]">{c}</span></div>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const ref = useScrollReveal();
  const steps = [{ icon: Search, title: "Choisir", desc: "Filtres intelligents pour trouver le tuteur ideal selon votre langue, votre fuseau horaire et vos objectifs.", color: "#0F5A47" }, { icon: Calendar, title: "Reserver", desc: "Un creneau qui marche pour VOUS. Matin, soir, week-end.", color: "#C9A84C" }, { icon: GraduationCap, title: "Apprendre", desc: "Cours live 1-to-1 en visioconference. Interaction reelle, correction en temps reel.", color: "#0F5A47" }, { icon: TrendingUp, title: "Elever", desc: "Votre progression est trackée. Chaque lecon vous rapproche de votre objectif.", color: "#C9A84C" }];
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-[#F9F7F2] relative overflow-hidden">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-24"><p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Comment ca marche</p><h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]" style={{ fontFamily: 'Playfair Display, serif' }}>Votre parcours en <span className="text-[#0F5A47]">4 etapes</span></h2></div>
        <div className="relative">
          <svg className="hidden lg:block absolute top-[60px] left-[12%] right-[12%] w-[76%] h-4 z-0" viewBox="0 0 800 20" preserveAspectRatio="none"><line x1="0" y1="10" x2="800" y2="10" stroke="#D1E7DE" strokeWidth="3" strokeDasharray="8 6" className="step-connector" /></svg>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 relative z-10">{steps.map((step, i) => (
            <div key={step.title} className="flex flex-col items-center text-center group">
              <div className="w-28 h-28 rounded-full flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 shadow-lg" style={{ backgroundColor: `${step.color}12`, border: `3px solid ${step.color}30` }}><div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: `${step.color}18` }}><step.icon className="w-10 h-10" style={{ color: step.color }} /></div></div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold mb-4" style={{ backgroundColor: step.color }}>{i + 1}</div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>{step.title}</h3>
              <p className="text-[#5A7A6F] leading-relaxed text-sm sm:text-base max-w-xs">{step.desc}</p>
            </div>
          ))}</div>
        </div>
      </div>
    </section>
  );
}

function SubjectsSection() {
  const ref = useScrollReveal();
  const subjects = [{ icon: BookOpen, title: "Quran Reading", desc: "Apprenez a lire le Coran avec la methode Noorani et les regles de base de la prononciation.", popular: false }, { icon: Sparkles, title: "Tajwid", desc: "Perfectionnez votre prononciation avec les regles avancees de recitation du Coran.", popular: true }, { icon: BookText, title: "Tartil", desc: "Maitrisez l'art de la recitation lente et melodieuse du Coran avec psalmodie.", popular: false }, { icon: BookMarked, title: "Hifdh", desc: "Memorisez le Coran avec une methode eprouvee et un suivi quotidien personnalise.", popular: true }, { icon: Scroll, title: "Sirah", desc: "Decouvrez la vie du Prophete, ses enseignements et leur application dans notre quotidien.", popular: false }, { icon: Languages, title: "Arabe", desc: "De l'alphabet a la conversation — maitrisez la langue du Coran etape par etape.", popular: false }];
  return (
    <section id="subjects" className="py-20 sm:py-28 bg-white">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20"><p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Notre programme</p><h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Ce que vous pouvez <span className="text-[#0F5A47]">apprendre</span></h2><p className="text-[#5A7A6F] max-w-xl mx-auto text-base sm:text-lg">Six matieres, un objectif : vous rapprocher du Livre d'Allah avec excellence.</p></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">{subjects.map((subject) => {
          const IconComp = subject.icon;
          return <Card key={subject.title} className="subject-card relative bg-white border border-[#D1E7DE] rounded-2xl overflow-hidden cursor-pointer group">
            {subject.popular && <BadgeInline className="absolute top-4 right-4 bg-[#C9A84C] text-[#08382D] font-bold text-xs px-3 py-1 z-10">Populaire</BadgeInline>}
            <CardContent className="p-6 sm:p-8"><div className="subject-icon w-14 h-14 rounded-xl bg-[#DFF3EC] flex items-center justify-center mb-5 text-[#0F5A47] transition-all duration-500"><IconComp className="w-7 h-7" /></div><h3 className="subject-title text-xl font-bold text-[#1A1A1A] mb-3 transition-colors duration-500" style={{ fontFamily: 'Playfair Display, serif' }}>{subject.title}</h3><p className="subject-desc text-[#5A7A6F] text-sm sm:text-base leading-relaxed transition-colors duration-500">{subject.desc}</p><div className="mt-5 flex items-center gap-2 text-[#0F5A47] font-medium text-sm group-hover:text-[#C9A84C] transition-colors"><span>En savoir plus</span><ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></div></CardContent>
          </Card>;
        })}</div>
      </div>
    </section>
  );
}

function MeetOurTeachersSection() {
  const ref = useScrollReveal();
  const tutors = [{ name: "Ahmed K.", flag: "MA", country: "Maroc", subject: "Tajwid", langs: "Arabe / Francais", price: 15, initials: "AK", color: "#0F5A47", rating: 4.9, native: true, children: false }, { name: "Fatima Z.", flag: "FR", country: "France", subject: "Hifdh", langs: "Francais / Anglais", price: 22, initials: "FZ", color: "#C9A84C", rating: 4.8, native: false, children: true }, { name: "Omar H.", flag: "CA", country: "Canada", subject: "Sirah", langs: "Anglais / Arabe", price: 25, initials: "OH", color: "#08382D", rating: 5.0, native: true, children: false }, { name: "Youssef A.", flag: "GB", country: "UK", subject: "Tartil", langs: "Anglais / Arabe", price: 20, initials: "YA", color: "#0F5A47", rating: 4.9, native: true, children: true }];
  const flagEmoji: Record<string, string> = { MA: "\uD83C\uDDF2\uD83C\uDDE6", FR: "\uD83C\uDDEB\uD83C\uDDF7", CA: "\uD83C\uDDE8\uD83C\uDDE6", GB: "\uD83C\uDDEC\uD83C\uDDE7" };
  return (
    <section id="teachers" className="py-20 sm:py-28 bg-[#F9F7F2]">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20"><p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Notre communaute</p><h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Rencontrez nos <span className="text-[#0F5A47]">tuteurs</span></h2><p className="text-[#5A7A6F] max-w-xl mx-auto text-base sm:text-lg">Des enseignants qualifies, verifies et passionnes repartis dans le monde entier.</p></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{tutors.map((t) => <Card key={t.name} className="for-who-card rounded-2xl overflow-hidden">
          <CardContent className="p-5 sm:p-6">
            <div className="flex items-center gap-4 mb-4"><div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: t.color }}>{t.initials}</div><div><h4 className="font-bold text-[#1A1A1A]">{t.name}</h4><p className="text-[#5A7A6F] text-sm flex items-center gap-1"><MapPin className="w-3 h-3" />{flagEmoji[t.flag] || ""} {t.country}</p></div></div>
            <div className="flex flex-wrap gap-1.5 mb-4"><BadgeInline className="bg-green-100 text-green-700"><CheckCircle className="w-3 h-3 mr-1" />Verifie</BadgeInline>{(t.rating ?? 0) >= 4.8 && <BadgeInline className="bg-[#C9A84C]/15 text-[#8B6F1E]"><Award className="w-3 h-3 mr-1" />Top Tutor</BadgeInline>}{t.native && <BadgeInline className="bg-[#DFF3EC] text-[#0F5A47]">Arabe Native</BadgeInline>}{t.children && <BadgeInline className="bg-pink-100 text-pink-700">Children Specialist</BadgeInline>}</div>
            <BadgeInline className="mb-3 bg-[#DFF3EC] text-[#0F5A47] font-medium text-xs">{t.subject}</BadgeInline><p className="text-[#5A7A6F] text-sm mb-4">{t.langs}</p>
            <div className="flex items-center justify-between"><span className="text-[#C9A84C] font-bold text-xl">${t.price}<span className="text-sm text-[#5A7A6F] font-normal">/h</span></span><Btn variant="outline" className="border-[#0F5A47] text-[#0F5A47] hover:bg-[#0F5A47] hover:text-white rounded-full text-xs px-4 py-2">Voir profil</Btn></div>
          </CardContent>
        </Card>)}</div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const ref = useScrollReveal();
  const testimonials = [{ name: "Fatima B.", location: "Paris, France", months: "8 mois", text: "My son completed Juz' Amma in 8 months. Sheikh Ahmed is incredibly patient." }, { name: "Mohammed K.", location: "London, UK", months: "6 mois", text: "After 10 years of trying, I finally understand Tajwid properly." }, { name: "Sarah M.", location: "Toronto, Canada", months: "1 an", text: "My daughter looks forward to her lessons every week. Best investment." }, { name: "Aisha R.", location: "New York, USA", months: "3 mois", text: "I was skeptical about online Quran learning. Irtaqii changed my mind." }];
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20"><p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Temoignages</p><h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]" style={{ fontFamily: 'Playfair Display, serif' }}>Ils nous font <span className="text-[#0F5A47]">confiance</span></h2></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">{testimonials.map((t) => <Card key={t.name} className="rounded-2xl border border-[#D1E7DE]">
          <CardContent className="p-6 sm:p-8"><StarRating rating={5} /><p className="text-[#1A1A1A] mt-5 mb-6 leading-relaxed text-base">{t.text}</p><div className="flex items-center gap-4"><div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0F5A47] to-[#C9A84C] flex items-center justify-center text-white font-bold text-lg">{t.name.charAt(0)}</div><div><p className="font-semibold text-[#1A1A1A] text-sm">{t.name} <span className="text-[#5A7A6F] font-normal">- {t.location}</span></p><p className="text-[#C9A84C] text-xs font-medium">{t.months}</p></div></div></CardContent>
        </Card>)}</div>
      </div>
    </section>
  );
}

function PricingSection() {
  const ref = useScrollReveal();
  const plans = [{ name: "Premier cours", duration: "30 min", price: "$15", desc: "Parfait pour tester.", features: ["1 cours de 30 min", "Tuteur verifie", "Support par chat"], recommended: false }, { name: "Cours individuel 60 min", duration: "60 min", price: "$25", desc: "Format privilegie par nos eleves.", features: ["1 cours de 60 min", "Tuteur verifie", "Support prioritaire", "Feedback detaille"], recommended: true }, { name: "Pack Famille", duration: "5 lecons + bonus", price: "$100", desc: "5 lecons + bonus pour votre famille.", features: ["5 lecons de 60 min", "1 lecon bonus offerte", "Tous les tuteurs", "Support prioritaire", "Progression trackee"], recommended: false }];
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-[#F9F7F2]">
      <div ref={ref} className="scroll-reveal max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20"><p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Tarifs transparents</p><h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Investissez dans votre <span className="text-[#0F5A47]">Akhira</span></h2></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">{plans.map((plan) => <Card key={plan.name} className={`relative bg-white rounded-2xl overflow-hidden ${plan.recommended ? 'pricing-recommended' : 'card-lift'}`}>
          {plan.recommended && <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-[#C9A84C] to-[#E8D5A3] text-[#08382D] text-center py-2 text-sm font-bold">Le plus choisi par les familles</div>}
          <CardContent className={`p-6 sm:p-8 ${plan.recommended ? 'pt-14' : ''}`}><p className="text-[#5A7A6F] text-sm font-medium mb-1">{plan.duration}</p><h3 className="text-2xl font-bold text-[#1A1A1A] mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{plan.name}</h3><div className="flex items-baseline gap-1 mb-3"><span className="text-4xl sm:text-5xl font-bold text-[#0F5A47]">{plan.price}</span></div><p className="text-[#5A7A6F] text-sm mb-5">{plan.desc}</p><ul className="space-y-2.5 mb-7">{plan.features.map((f) => <li key={f} className="flex items-start gap-3 text-sm text-[#1A1A1A]"><CheckCircle className="w-4 h-4 text-[#0F5A47] flex-shrink-0 mt-0.5" /><span>{f}</span></li>)}</ul><Btn className={`w-full py-5 rounded-xl text-base ${plan.recommended ? '' : 'bg-[#08382D] text-white hover:bg-[#0F5A47]'}`}>{plan.recommended ? 'Choisir' : 'Choisir ce plan'}</Btn></CardContent>
        </Card>)}</div>
        <div className="flex items-center justify-center gap-2 mt-10 text-[#5A7A6F] text-sm"><Shield className="w-5 h-5 text-[#0F5A47]" /><span>Satisfaction garantie ou rembourse sous 7 jours</span></div>
      </div>
    </section>
  );
}

function CalculatorSection() {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<string | null>(null);
  const [level, setLevel] = useState<string | null>(null);
  const ref = useScrollReveal();
  const goalOptions = [{ key: "read", label: "Apprendre a lire le Coran", icon: BookOpen }, { key: "tajwid", label: "Ameliorer mon Tajwid", icon: Sparkles }, { key: "hifdh", label: "Memoriser le Coran (Hifdh)", icon: BookMarked }, { key: "arabic", label: "Apprendre l'arabe", icon: Languages }];
  const levelOptions = ["Debutant", "Intermediaire", "Avance"];
  const result = useMemo(() => {
    if (!goal || !level) return null;
    const matrix: Record<string, Record<string, { freq: string; duration: string; cost: string }>> = { read: { Debutant: { freq: "2 cours/semaine", duration: "6-8 mois", cost: "~$120/mois" }, Intermediaire: { freq: "2 cours/semaine", duration: "4-6 mois", cost: "~$120/mois" }, Avance: { freq: "1 cours/semaine", duration: "3-4 mois", cost: "~$60/mois" } }, tajwid: { Debutant: { freq: "2 cours/semaine", duration: "10-14 mois", cost: "~$200/mois" }, Intermediaire: { freq: "2 cours/semaine", duration: "6-10 mois", cost: "~$200/mois" }, Avance: { freq: "1-2 cours/semaine", duration: "4-6 mois", cost: "~$100-200/mois" } }, hifdh: { Debutant: { freq: "4 cours/semaine", duration: "24-36 mois", cost: "~$400/mois" }, Intermediaire: { freq: "4 cours/semaine", duration: "18-24 mois", cost: "~$400/mois" }, Avance: { freq: "3-4 cours/semaine", duration: "12-18 mois", cost: "~$300-400/mois" } }, arabic: { Debutant: { freq: "2 cours/semaine", duration: "8-12 mois", cost: "~$120/mois" }, Intermediaire: { freq: "2 cours/semaine", duration: "6-8 mois", cost: "~$120/mois" }, Avance: { freq: "1-2 cours/semaine", duration: "4-6 mois", cost: "~$60-120/mois" } } };
    return matrix[goal]?.[level] || null;
  }, [goal, level]);
  return (
    <section className="py-20 sm:py-28 bg-[#F9F7F2]">
      <div ref={ref} className="scroll-reveal max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Simulateur</p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>Quel est votre <span className="text-[#0F5A47]">objectif</span> ?</h2>
        <p className="text-[#5A7A6F] mb-10">3 questions, un plan personnalise.</p>
        {step >= 1 && <div className="mb-10 animate-fade-in-up"><h3 className="text-lg font-bold text-[#1A1A1A] mb-5">1. Quel est votre objectif ?</h3><div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">{goalOptions.map((g) => <button key={g.key} onClick={() => { setGoal(g.key); setStep(2); setLevel(null); }} className={`flex items-center gap-3 px-5 py-4 rounded-xl border-2 text-left transition-all ${goal === g.key ? 'border-[#0F5A47] bg-[#0F5A47]/5' : 'border-[#D1E7DE] hover:border-[#0F5A47]'}`}><g.icon className={`w-5 h-5 ${goal === g.key ? 'text-[#0F5A47]' : 'text-[#5A7A6F]'}`} /><span className="font-medium text-[#1A1A1A]">{g.label}</span></button>)}</div></div>}
        {step >= 2 && <div className="mb-10 animate-fade-in-up"><h3 className="text-lg font-bold text-[#1A1A1A] mb-5">2. Votre niveau ?</h3><div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">{levelOptions.map((l) => <button key={l} onClick={() => { setLevel(l); setStep(3); }} className={`px-6 py-4 rounded-xl border-2 font-medium transition-all ${level === l ? 'border-[#0F5A47] bg-[#0F5A47]/5 text-[#0F5A47]' : 'border-[#D1E7DE] text-[#1A1A1A] hover:border-[#0F5A47]'}`}>{l}</button>)}</div></div>}
        {step >= 3 && result && <div className="bg-gradient-to-br from-[#C9A84C]/10 to-[#E8D5A3]/10 border-2 border-[#C9A84C] rounded-2xl p-6 sm:p-8 text-left animate-fade-in-up"><h3 className="text-lg font-bold text-[#1A1A1A] mb-5 text-center">3. Nous recommandons</h3><div className="grid grid-cols-3 gap-4 sm:gap-8 mb-6 text-center"><div><p className="text-[#5A7A6F] text-sm mb-1">Frequence</p><p className="font-bold text-[#1A1A1A] text-lg">{result.freq}</p></div><div><p className="text-[#5A7A6F] text-sm mb-1">Duree estimee</p><p className="font-bold text-[#1A1A1A] text-lg">{result.duration}</p></div><div><p className="text-[#5A7A6F] text-sm mb-1">Budget</p><p className="font-bold text-[#C9A84C] text-lg">{result.cost}</p></div></div><div className="text-center"><Btn className="px-8 py-4 text-base"><Search className="w-5 h-5 mr-2" /> Voir les tuteurs disponibles</Btn></div><button onClick={() => { setStep(1); setGoal(null); setLevel(null); }} className="text-[#5A7A6F] text-sm mt-4 hover:text-[#0F5A47] transition-colors">Recommencer</button></div>}
      </div>
    </section>
  );
}

function FindYourTutorSection() {
  const ref = useScrollReveal();
  const [subject, setSubject] = useState("all");
  const [lang, setLang] = useState("all");
  const allTutors = [{ name: "Ahmed K.", country: "Maroc", subject: "Tajwid", lang: "Arabe", price: 15, rating: 4.9, initials: "AK", color: "#0F5A47", native: true, children: false }, { name: "Fatima Z.", country: "France", subject: "Hifdh", lang: "Francais", price: 22, rating: 4.8, initials: "FZ", color: "#C9A84C", native: false, children: true }, { name: "Omar H.", country: "Canada", subject: "Sirah", lang: "Anglais", price: 25, rating: 5.0, initials: "OH", color: "#08382D", native: true, children: false }, { name: "Youssef A.", country: "UK", subject: "Tartil", lang: "Anglais", price: 20, initials: "YA", color: "#0F5A47", rating: 4.9, native: true, children: true }, { name: "Layla M.", country: "Egypte", subject: "Quran Reading", lang: "Arabe", price: 12, rating: 4.7, initials: "LM", color: "#C9A84C", native: true, children: true }, { name: "Ibrahim S.", country: "USA", subject: "Arabe", lang: "Anglais", price: 28, rating: 4.9, initials: "IS", color: "#08382D", native: true, children: false }, { name: "Amina B.", country: "Maroc", subject: "Hifdh", lang: "Francais", price: 18, rating: 4.8, initials: "AB", color: "#0F5A47", native: true, children: true }, { name: "Hassan R.", country: "France", subject: "Tajwid", lang: "Arabe", price: 20, rating: 5.0, initials: "HR", color: "#C9A84C", native: true, children: false }];
  const filtered = allTutors.filter(t => (subject === "all" || t.subject === subject) && (lang === "all" || t.lang === lang));
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14"><p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Recherche</p><h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Trouvez votre <span className="text-[#0F5A47]">tuteur</span></h2></div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <div className="relative"><Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A7A6F]" /><select value={subject} onChange={(e) => setSubject(e.target.value)} className="pl-10 pr-8 py-3 rounded-xl border border-[#D1E7DE] bg-white text-[#1A1A1A] text-sm appearance-none cursor-pointer focus:border-[#C9A84C] focus:outline-none"><option value="all">Toutes matieres</option><option value="Quran Reading">Quran Reading</option><option value="Tajwid">Tajwid</option><option value="Tartil">Tartil</option><option value="Hifdh">Hifdh</option><option value="Sirah">Sirah</option><option value="Arabe">Arabe</option></select></div>
          <div className="relative"><Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A7A6F]" /><select value={lang} onChange={(e) => setLang(e.target.value)} className="pl-10 pr-8 py-3 rounded-xl border border-[#D1E7DE] bg-white text-[#1A1A1A] text-sm appearance-none cursor-pointer focus:border-[#C9A84C] focus:outline-none"><option value="all">Toutes langues</option><option value="Arabe">Arabe</option><option value="Francais">Francais</option><option value="Anglais">Anglais</option></select></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{filtered.map((t) => <Card key={`${t.name}-${t.country}`} className="for-who-card rounded-2xl overflow-hidden">
          <CardContent className="p-5">
            <div className="flex items-center gap-3 mb-3"><div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: t.color }}>{t.initials}</div><div><h4 className="font-bold text-[#1A1A1A] text-sm">{t.name}</h4><p className="text-[#5A7A6F] text-xs">{t.country}</p></div></div>
            <div className="flex flex-wrap gap-1.5 mb-3"><BadgeInline className="bg-green-100 text-green-700"><CheckCircle className="w-3 h-3 mr-1" />Verifie</BadgeInline>{(t.rating ?? 0) >= 4.8 && <BadgeInline className="bg-[#C9A84C]/15 text-[#8B6F1E]"><Award className="w-3 h-3 mr-1" />Top Tutor</BadgeInline>}{t.native && <BadgeInline className="bg-[#DFF3EC] text-[#0F5A47]">Arabe Native</BadgeInline>}{t.children && <BadgeInline className="bg-pink-100 text-pink-700">Children Specialist</BadgeInline>}</div>
            <div className="flex items-center gap-2 mb-3"><BadgeInline className="bg-[#DFF3EC] text-[#0F5A47] text-xs">{t.subject}</BadgeInline><BadgeInline className="bg-[#F9F7F2] text-[#5A7A6F] text-xs">{t.lang}</BadgeInline></div>
            <div className="flex items-center justify-between"><span className="text-[#C9A84C] font-bold">${t.price}<span className="text-xs text-[#5A7A6F] font-normal">/h</span></span><span className="flex items-center gap-1 text-sm text-[#1A1A1A]"><Star className="w-3.5 h-3.5 fill-[#C9A84C] text-[#C9A84C]" />{t.rating}</span></div>
          </CardContent>
        </Card>)}</div>
        {filtered.length === 0 && <p className="text-center text-[#5A7A6F] mt-8">Aucun tuteur ne correspond a ces filtres.</p>}
      </div>
    </section>
  );
}

function TrustSection() {
  const ref = useScrollReveal();
  const items = [{ icon: Shield, title: "Satisfaction garantie", desc: "Premier cours satisfait ou rembourse" }, { icon: Lock, title: "Paiement securise Stripe", desc: "Vos donnees sont protegees" }, { icon: BadgeCheck, title: "Tuteurs verifies manuellement", desc: "Chaque professeur est approuve par nous" }, { icon: Headphones, title: "Support FR / EN / AR", desc: "Une equipe a votre ecoute" }];
  return (
    <section className="py-20 sm:py-28 bg-[#F9F7F2]">
      <div ref={ref} className="scroll-reveal max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-16"><p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Confiance</p><h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A1A]" style={{ fontFamily: 'Playfair Display, serif' }}>Pourquoi les parents nous font <span className="text-[#0F5A47]">confiance</span></h2></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">{items.map((item) => <div key={item.title} className="text-center p-6 bg-white rounded-2xl border border-[#D1E7DE] card-lift"><div className="w-14 h-14 rounded-2xl bg-[#DFF3EC] flex items-center justify-center text-[#0F5A47] mx-auto mb-4"><item.icon className="w-7 h-7" /></div><h4 className="font-bold text-[#1A1A1A] text-lg mb-2">{item.title}</h4><p className="text-[#5A7A6F] text-sm leading-relaxed">{item.desc}</p></div>)}</div>
      </div>
    </section>
  );
}

function BecomeTutorSection() {
  const ref = useScrollReveal();
  const benefits = [{ icon: DollarSign, title: "75% de commission", desc: "Parmi les plus elevees du marche." }, { icon: Clock, title: "Horaires flexibles", desc: "Vous choisissez vos disponibilites." }, { icon: Globe, title: "Eleves du monde entier", desc: "Enseignez a des etudiants de 30+ pays." }, { icon: TrendingUp, title: "Croissance garantie", desc: "Bonus et visibilite progressifs." }];
  return (
    <section id="become-tutor" className="py-20 sm:py-28 bg-white">
      <div ref={ref} className="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-[#C9A84C] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Rejoignez-nous</p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#1A1A1A] mb-4 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>Vous enseignez le Coran ? <span className="text-[#0F5A47]">Rejoignez Irtaqii.</span></h2>
            <p className="text-[#5A7A6F] text-base sm:text-lg mb-8 leading-relaxed">Nous recherchons des tuteurs passionnes pour accompagner nos eleves. Ensemble, eclairons des vies.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">{benefits.map((b) => <div key={b.title} className="flex items-start gap-4"><div className="w-12 h-12 rounded-xl bg-[#DFF3EC] flex items-center justify-center text-[#0F5A47] flex-shrink-0"><b.icon className="w-6 h-6" /></div><div><h4 className="font-bold text-[#1A1A1A] text-sm mb-1">{b.title}</h4><p className="text-[#5A7A6F] text-xs leading-relaxed">{b.desc}</p></div></div>)}</div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Btn className="px-8 py-5 sm:py-6 text-base">Postuler comme tuteur</Btn>
              <Btn variant="outline" className="border-[#0F5A47] text-[#0F5A47] hover:bg-[#0F5A47] hover:text-white px-8 py-5 sm:py-6 text-base">En savoir plus</Btn>
            </div>
          </div>
          <div className="relative">
            <div className="relative bg-gradient-to-br from-[#08382D] to-[#0F5A47] rounded-3xl p-8 sm:p-12 overflow-hidden">
              <div className="geometric-pattern absolute inset-0 opacity-20" />
              <div className="relative z-10 text-center">
                <Image src="/logo.png" alt="Irtaqii" width={120} height={120} className="w-24 h-24 object-contain mx-auto mb-6 opacity-90" />
                <p className="text-white/60 text-sm mb-2">Deja plus de</p>
                <p className="text-4xl sm:text-5xl font-bold text-[#C9A84C] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}><AnimatedCounter target={180} suffix="+" /></p>
                <p className="text-white font-bold text-lg mb-8">tuteurs actifs dans le monde</p>
                <div className="flex items-center justify-center gap-6 text-white font-bold text-sm"><div className="flex items-center gap-2"><Users className="w-4 h-4 text-[#C9A84C]" /><span>Communaute</span></div><div className="flex items-center gap-2"><Shield className="w-4 h-4 text-[#C9A84C]" /><span>Verifie</span></div><div className="flex items-center gap-2"><Heart className="w-4 h-4 text-[#C9A84C]" /><span>Passion</span></div></div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-[#C9A84C] text-[#08382D] rounded-2xl px-5 py-4 shadow-xl shadow-[#C9A84C]/20"><p className="font-bold text-lg">$2,400/mo</p><p className="text-xs opacity-80">revenu moyen tuteur actif</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = { Matieres: ["Quran Reading", "Tajwid", "Tartil", "Hifdh", "Sirah", "Arabe"], Entreprise: ["A propos", "Carrieres", "Blog", "Presse"], Aide: ["Centre d'aide", "Contact", "FAQ", "Statut"], Legal: ["CGU", "Confidentialite", "Cookies", "Mentions legales"] };
  return (
    <footer id="footer" className="bg-[#08382D] pt-16 sm:pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8 mb-14">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5"><Image src="/logo.png" alt="Irtaqii" width={120} height={120} className="w-20 h-20 sm:w-24 sm:h-24 object-contain" /><span className="text-white font-bold text-xl tracking-wider" style={{ fontFamily: 'Cinzel, serif' }}>IRTAQII</span></div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">La plateforme moderne d'apprentissage du Coran. Des tuteurs verifies, des cours live 1-to-1.</p>
            <div className="flex gap-2"><input type="email" placeholder="Votre email" className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#C9A84C] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30" /><Btn className="px-5 py-2.5 text-sm">OK</Btn></div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => <div key={title}><h4 className="text-white font-semibold text-sm mb-4">{title}</h4><ul className="space-y-2.5">{links.map((link) => <li key={link}><a href="#" className="text-white/50 hover:text-[#C9A84C] text-sm transition-colors">{link}</a></li>)}</ul></div>)}
        </div>
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4"><p className="text-white/40 text-sm text-center sm:text-left">&copy; 2026 Irtaqii. From Letters to Light.</p><div className="flex items-center gap-5"><a href="#" className="text-white/40 hover:text-[#C9A84C] transition-colors"><Mail className="w-5 h-5" /></a><a href="#" className="text-white/40 hover:text-[#C9A84C] transition-colors"><Phone className="w-5 h-5" /></a><a href="#" className="text-white/40 hover:text-[#C9A84C] transition-colors"><Globe className="w-5 h-5" /></a></div></div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5"><div className="flex items-center gap-2 text-white/40 text-sm"><Lock className="w-4 h-4" /><span>Secure payments powered by</span><span className="text-white font-bold">Stripe</span></div><div className="flex items-center gap-2 text-white/40 text-sm"><span className="hover:text-[#C9A84C] cursor-pointer transition-colors">FR</span><span>|</span><span className="hover:text-[#C9A84C] cursor-pointer transition-colors">EN</span><span>|</span><span className="hover:text-[#C9A84C] cursor-pointer transition-colors">AR</span></div></div>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   STUDENT DASHBOARD — PAGE CONTENT
   ============================================================ */
function NextLessonSection() {
  return (
    <div className="relative bg-gradient-to-br from-[#E8F5F0] to-[#DFF3EC] rounded-2xl border-2 border-[#C9A84C] shadow-lg shadow-[#C9A84C]/15 overflow-hidden">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6"><BadgeInline className="bg-[#C9A84C]/20 text-[#8B6F1E] font-bold text-sm px-3 py-1.5"><Clock className="w-4 h-4 mr-1" /> Dans 2h15</BadgeInline></div>
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6"><BadgeInline className="bg-[#0F5A47] text-white font-semibold">PROCHAIN COURS</BadgeInline></div>
        <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-8">
          <TutorAvatar seed="ahmed" className="w-16 h-16 sm:w-20 sm:h-20 text-xl" />
          <div className="flex-1">
            <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>Sheikh Ahmed K.</h2>
            <div className="flex flex-wrap items-center gap-4 text-sm text-[#5A7A6F] mb-3"><span className="flex items-center gap-1"><Star className="w-4 h-4 fill-[#C9A84C] text-[#C9A84C]" /> 4.9 (47 avis)</span><span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Maroc</span><BadgeInline className="bg-[#0F5A47] text-white">Tajwid</BadgeInline></div>
            <p className="text-[#1A1A1A] font-medium mb-1">Sourate Al-Baqarah, versets 1-10</p>
            <p className="text-[#5A7A6F] text-sm mb-6">Mercredi 10 Juin, 14:00 (30 min)</p>
            <div className="flex flex-wrap gap-3 mb-4">
              <Btn className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl text-sm flex items-center gap-2"><Video className="w-4 h-4" /> Rejoindre le cours</Btn>
              <Btn variant="outline" className="border-[#D1E7DE] text-[#5A7A6F] hover:bg-white px-5 py-3 rounded-xl text-sm flex items-center gap-2"><RotateCcw className="w-4 h-4" /> Reporter</Btn>
              <Btn variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 px-5 py-3 rounded-xl text-sm flex items-center gap-2"><X className="w-4 h-4" /> Annuler</Btn>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#5A7A6F]"><Video className="w-3.5 h-3.5" /><span>Google Meet : meet.google.com/irtaqii-ahmed-k</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UpcomingListSection() {
  const lessons = [{ day: "Mer", time: "14:00", subject: "Tajwid", tutor: "Ahmed K.", color: "#0F5A47" }, { day: "Ven", time: "18:00", subject: "Hifdh", tutor: "Fatima Z.", color: "#C9A84C" }, { day: "Dim", time: "11:00", subject: "Sirah", tutor: "Omar H.", color: "#08382D" }];
  return <Card><CardContent className="p-5 sm:p-6"><h3 className="text-sm font-bold text-[#5A7A6F] uppercase tracking-wider mb-4">Mes prochaines lecons</h3><div className="space-y-3">{lessons.map((l, i) => <div key={i} className="flex items-center gap-4 text-sm"><div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: l.color }} /><span className="text-[#5A7A6F] w-20">{l.day} {l.time}</span><span className="font-medium text-[#1A1A1A] flex-1">{l.subject}</span><span className="text-[#5A7A6F]">{l.tutor}</span></div>)}</div></CardContent></Card>;
}

function MyTutorsSection() {
  const tutors = [{ seed: "ahmed", name: "Ahmed K.", subject: "Tajwid", color: "#0F5A47" }, { seed: "fatima", name: "Fatima Z.", subject: "Hifdh", color: "#C9A84C" }, { seed: "omar", name: "Omar H.", subject: "Sirah", color: "#08382D" }];
  return (
    <Card>
      <div className="px-6 py-5 border-b border-[#D1E7DE] flex items-center justify-between"><h3 className="text-lg font-bold text-[#1A1A1A]" style={{ fontFamily: 'Playfair Display, serif' }}>Mes tuteurs</h3></div>
      <CardContent className="p-5 sm:p-6">
        <div className="space-y-4">{tutors.map((t) => <div key={t.name} className="flex items-center gap-4"><TutorAvatar seed={t.seed} className="w-[62px] h-[62px] text-sm" /><div className="flex-1"><p className="font-semibold text-[#1A1A1A] text-sm">{t.name}</p><p className="text-[#5A7A6F] text-xs">{t.subject}</p></div><Btn variant="outline" className="border-[#D1E7DE] text-[#5A7A6F] hover:text-[#0F5A47] hover:border-[#0F5A47] rounded-full text-xs px-3 py-1.5 flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" /> Continuer la conversation</Btn></div>)}</div>
        <button className="mt-4 text-[#0F5A47] text-sm font-medium hover:text-[#C9A84C] transition-colors flex items-center gap-1">Voir tous mes tuteurs <ChevronRight className="w-4 h-4" /></button>
      </CardContent>
    </Card>
  );
}

function ProgressSection() {
  const subjects = [{ name: "Tajwid", value: 80, color: "#0F5A47", last: "Ghunnah", next: "Ikhfa", isHifdh: false }, { name: "Sirah", value: 40, color: "#08382D", last: "Hijra", next: "Bataille de Badr", isHifdh: false }, { name: "Arabe", value: 60, color: "#0F5A47", last: "Verbes irreguliers", next: "I'rab complet", isHifdh: false }];
  return (
    <Card>
      <div className="px-6 py-5 border-b border-[#D1E7DE] flex items-center justify-between"><h3 className="text-lg font-bold text-[#1A1A1A] flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif' }}><TrendingUp className="w-5 h-5 text-[#0F5A47]" /> Ma progression</h3></div>
      <CardContent className="p-5 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {subjects.map((s) => <div key={s.name}><div className="flex items-center justify-between mb-2"><span className="font-semibold text-[#1A1A1A] text-sm">{s.name}</span><span className="font-bold text-sm" style={{ color: s.color }}>{s.value}%</span></div><div className="w-full h-2.5 bg-[#F9F7F2] rounded-full overflow-hidden"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${s.value}%`, backgroundColor: s.color }} /></div><div className="flex items-center justify-between mt-2 text-xs text-[#5A7A6F]"><span>Derniere : {s.last}</span><span>Suivant : {s.next}</span></div></div>)}
          <div className="sm:col-span-2"><HifdhProgress current={6} total={30} /></div>
        </div>
      </CardContent>
    </Card>
  );
}

function HistorySection() {
  const lessons = [{ date: "08/06", tutor: "Ahmed K.", subject: "Tajwid", duration: "30min", status: "done" }, { date: "05/06", tutor: "Fatima Z.", subject: "Hifdh", duration: "60min", status: "done" }, { date: "01/06", tutor: "Omar H.", subject: "Sirah", duration: "30min", status: "cancelled" }, { date: "28/05", tutor: "Ahmed K.", subject: "Tajwid", duration: "60min", status: "done" }];
  return (
    <Card>
      <div className="px-6 py-5 border-b border-[#D1E7DE] flex items-center justify-between"><h3 className="text-lg font-bold text-[#1A1A1A]" style={{ fontFamily: 'Playfair Display, serif' }}>Historique des cours</h3></div>
      <div className="p-0 overflow-x-auto">
        <table className="w-full text-sm min-w-[500px]">
          <thead><tr className="bg-[#F9F7F2] text-[#5A7A6F] text-left"><th className="px-6 py-3 font-medium">Date</th><th className="px-6 py-3 font-medium">Tuteur</th><th className="px-6 py-3 font-medium">Matiere</th><th className="px-6 py-3 font-medium">Duree</th><th className="px-6 py-3 font-medium">Statut</th><th className="px-6 py-3 font-medium">Notes</th></tr></thead>
          <tbody>{lessons.map((l, i) => <tr key={i} className="border-t border-[#D1E7DE]"><td className="px-6 py-4 text-[#1A1A1A]">{l.date}</td><td className="px-6 py-4 font-medium text-[#1A1A1A]">{l.tutor}</td><td className="px-6 py-4 text-[#5A7A6F]">{l.subject}</td><td className="px-6 py-4 text-[#5A7A6F]">{l.duration}</td><td className="px-6 py-4">{l.status === "done" ? <span className="inline-flex items-center gap-1 text-green-600 text-xs font-medium"><CheckCircle className="w-3.5 h-3.5" /> Termine</span> : <span className="inline-flex items-center gap-1 text-red-500 text-xs font-medium"><XCircle className="w-3.5 h-3.5" /> Annule</span>}</td><td className="px-6 py-4">{l.status === "done" ? <button className="text-[#0F5A47] text-xs font-medium hover:text-[#C9A84C] transition-colors flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Voir</button> : <span className="text-[#D1E7DE] text-xs">-</span>}</td></tr>)}</tbody>
        </table>
      </div>
    </Card>
  );
}

function CreditsSection() {
  return (
    <Card>
      <CardContent className="p-5 sm:p-6">
        <h3 className="text-lg font-bold text-[#1A1A1A] flex items-center gap-2 mb-5" style={{ fontFamily: 'Playfair Display, serif' }}><Wallet className="w-5 h-5 text-[#C9A84C]" /> Mes credits</h3>
        <div className="flex items-center gap-6 mb-6"><div><p className="text-3xl font-bold text-[#0F5A47]">87.5 Credits</p><p className="text-[#5A7A6F] text-sm">~ $87.50</p></div></div>
        <Btn className="w-full py-3 rounded-xl text-base flex items-center justify-center gap-2 mb-6"><Tag className="w-4 h-4" /> Acheter des credits</Btn>
        <div className="border-t border-[#D1E7DE] pt-4"><p className="text-xs text-[#5A7A6F] font-semibold uppercase tracking-wider mb-3">Historique</p><div className="space-y-2.5"><div className="flex items-center justify-between text-sm"><span className="text-green-600 font-medium">+52.5 cr</span><span className="text-[#5A7A6F]">Pack famille</span><span className="text-[#D1E7DE] text-xs">02/06</span></div><div className="flex items-center justify-between text-sm"><span className="text-red-500 font-medium">-25 cr</span><span className="text-[#5A7A6F]">Cours Ahmed K.</span><span className="text-[#D1E7DE] text-xs">01/06</span></div><div className="flex items-center justify-between text-sm"><span className="text-green-600 font-medium">+50 cr</span><span className="text-[#5A7A6F]">Achat credits</span><span className="text-[#D1E7DE] text-xs">28/05</span></div></div></div>
      </CardContent>
    </Card>
  );
}

function SuggestionsSection() {
  return (
    <Card>
      <CardContent className="p-5 sm:p-6">
        <h3 className="text-lg font-bold text-[#1A1A1A] mb-4 flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif' }}><Lightbulb className="w-5 h-5 text-[#C9A84C]" /> Suggestions pour vous</h3>
        <div className="space-y-4">
          <div className="bg-[#DFF3EC]/40 rounded-xl p-4 border border-[#D1E7DE]"><BadgeInline className="bg-[#DFF3EC] text-[#0F5A47] mb-2">Tajwid avance</BadgeInline><p className="text-[#1A1A1A] font-medium text-sm mb-1">Cours Tajwid avance avec Ahmed K.</p><p className="text-[#5A7A6F] text-xs mb-3">Base sur votre progression actuelle de 80%</p><Btn variant="outline" className="border-[#0F5A47] text-[#0F5A47] hover:bg-[#0F5A47] hover:text-white rounded-full text-xs px-4 py-1.5 flex items-center gap-1"><Search className="w-3.5 h-3.5" /> Voir</Btn></div>
          <div className="bg-[#C9A84C]/10 rounded-xl p-4 border border-[#C9A84C]/20"><BadgeInline className="bg-[#C9A84C]/15 text-[#8B6F1E] mb-2">Economies</BadgeInline><p className="text-[#1A1A1A] font-medium text-sm mb-1">Pack Famille (economisez 10%)</p><p className="text-[#5A7A6F] text-xs mb-3">5 lecons + 1 bonus pour toute la famille</p><Btn className="rounded-full text-xs px-4 py-1.5">Decouvrir</Btn></div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ============================================================
   MAIN EXPORT — Combined Landing + Student Dashboard
   ============================================================ */
export default function StudentDashboardPage() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const isDashboard = pathname.includes('/dashboard');

  if (isDashboard) {
    return (
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6"><NextLessonSection /><UpcomingListSection /><MyTutorsSection /><ProgressSection /><HistorySection /></div>
        <div className="space-y-6"><CreditsSection /><SuggestionsSection /></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F9F7F2]">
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