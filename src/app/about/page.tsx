"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Users,
  Globe,
  Star,
  BookOpen,
  ArrowRight,
  Mail,
  ExternalLink,
  Shield,
  Heart,
  Award,
  CheckCircle,
  Menu,
  X,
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

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 40); window.addEventListener("scroll", onScroll); return () => window.removeEventListener("scroll", onScroll); }, []);
  const navLinks = [
    { label: "Accueil", href: "/#hero" },
    { label: "Matières", href: "/#subjects" },
    { label: "Fonctionnement", href: "/#how-it-works" },
    { label: "Tarifs", href: "/#pricing" },
    { label: "Tuteurs", href: "/#teachers" },
    { label: "Contact", href: "/contact" },
  ];
  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "navbar-scrolled py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className={`flex items-center justify-center rounded-xl transition-all duration-300 ${scrolled ? 'bg-[#C9A84C]/20 p-1.5' : 'bg-white/10 p-1.5'}`}>
              <Image src="/logo.png" alt="Irtaqii" width={64} height={64} className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 object-contain" />
            </div>
            <span className="text-white font-bold text-lg sm:text-xl tracking-[0.2em] drop-shadow-lg" style={{ fontFamily: 'Cinzel, serif', textShadow: '0 0 8px rgba(201,168,76,0.4), 0 2px 4px rgba(0,0,0,0.3)' }}>IRTAQII</span>
          </Link>
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-white/80 hover:text-[#C9A84C] text-sm font-medium transition-colors duration-300">{link.label}</Link>
            ))}
            <Link href="/register">
              <Button className="gold-btn text-[#08382D] font-bold px-6 py-2 rounded-full text-sm border-0">Réserver mon premier cours</Button>
            </Link>
          </div>
          <button className="lg:hidden text-white p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>
      <div className={`fixed inset-0 z-40 bg-[#08382D]/98 backdrop-blur-xl transition-transform duration-500 lg:hidden ${mobileOpen ? "mobile-menu-open" : "mobile-menu-closed translate-x-full"}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8 pt-20">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-white text-2xl font-medium hover:text-[#C9A84C] transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>{link.label}</Link>
          ))}
          <Link href="/register">
            <Button className="gold-btn text-[#08382D] font-bold px-10 py-4 rounded-full text-lg mt-4 border-0" onClick={() => setMobileOpen(false)}>Réserver mon premier cours</Button>
          </Link>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  const footerLinks: Record<string, { label: string; href: string }[]> = {
    Matières: [
      { label: "Quran Reading", href: "/#subjects" },
      { label: "Tajwid", href: "/#subjects" },
      { label: "Tartil", href: "/#subjects" },
      { label: "Hifdh", href: "/#subjects" },
      { label: "Sirah", href: "/#subjects" },
      { label: "Arabe", href: "/#subjects" },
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
              <a href="tel:+13075551234" className="text-white/40 hover:text-[#C9A84C] transition-colors"><ExternalLink className="w-5 h-5" /></a>
              <span className="text-white/40 hover:text-[#C9A84C] transition-colors cursor-pointer"><Globe className="w-5 h-5" /></span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2 text-white/40 text-sm">
              <Shield className="w-4 h-4" />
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
   HERO INTERNE
   ============================================================ */
function PageHero({ title, breadcrumb }: { title: string; breadcrumb: string }) {
  return (
    <section className="relative overflow-hidden bg-[#0F5A47] px-4 pt-32 pb-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-[#C9A84C]" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-[#C9A84C]" />
      </div>
      <div className="relative mx-auto max-w-4xl text-center">
        <p className="text-[#E8D5A3] text-sm tracking-[0.2em] uppercase mb-4 font-medium">{breadcrumb}</p>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <div className="islamic-divider max-w-xs mx-auto mt-6 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-[#C9A84C]/50" />
          <div className="w-2 h-2 rotate-45 border border-[#C9A84C]" />
          <div className="h-px w-12 bg-[#C9A84C]/50" />
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PAGE CONTENT
   ============================================================ */
export default function AboutPage() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();
  const ref4 = useScrollReveal();

  const values = [
    { icon: Award, title: "Excellence", desc: "Nous sélectionnons rigoureusement chaque tuteur pour garantir une éducation coranique de la plus haute qualité." },
    { icon: Heart, title: "Accessibilité", desc: "L'apprentissage du Coran doit être accessible à tous, partout dans le monde, à tout moment." },
    { icon: Shield, title: "Confiance", desc: "La sécurité de vos enfants est notre priorité absolue. Vérification complète de chaque tuteur." },
    { icon: Users, title: "Communauté", desc: "Une communauté mondiale unie par l'amour du Coran, connectant 32 pays et 180+ tuteurs." },
  ];

  const stats = [
    { icon: Users, value: "180+", label: "Tuteurs certifiés" },
    { icon: Globe, value: "32", label: "Pays" },
    { icon: BookOpen, value: "1247", label: "Cours donnés" },
    { icon: Star, value: "4.9/5", label: "Note moyenne" },
  ];

  const team = [
    { name: "Ahmad E.", role: "CEO & Co-fondateur", initials: "AE", color: "#0F5A47" },
    { name: "Youssef B.", role: "CTO & Co-fondateur", initials: "YB", color: "#C9A84C" },
    { name: "Dr. Fatima Z.", role: "Head of Education", initials: "FZ", color: "#08382D" },
    { name: "Sarah M.", role: "Community Manager", initials: "SM", color: "#0F5A47" },
  ];

  return (
    <main className="min-h-screen bg-[#F9F7F2]">
      <Navbar />
      <PageHero title="À propos d'Irtaqii" breadcrumb="Accueil > À propos" />

      {/* Mission */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div ref={ref1} className="scroll-reveal max-w-4xl mx-auto text-center">
          <BadgeInline className="mb-6 bg-[#C9A84C]/15 text-[#8B6F1E] font-bold">Notre mission</BadgeInline>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#08382D] mb-6">
            From Letters to <span className="text-[#0F5A47]">Light</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Irtaqii est une plateforme premium d&apos;apprentissage du Coran en ligne, 
            fondée avec la conviction que chaque musulman mérite un accès authentique 
            et de haute qualité à l&apos;éducation coranique. Nos marchés couvrent les 
            États-Unis, le Canada, le Royaume-Uni et l&apos;Europe.
          </p>
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div ref={ref2} className="scroll-reveal max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <BadgeInline className="mb-4 bg-[#DFF3EC] text-[#0F5A47]">Nos valeurs</BadgeInline>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#08382D]">Ce qui nous anime</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <Card key={v.title} className="card-lift">
                <CardContent className="p-8 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-[#DFF3EC] flex items-center justify-center text-[#0F5A47] mx-auto mb-4">
                    <v.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#08382D] mb-2">{v.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Chiffres */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-[#0F5A47]">
        <div ref={ref3} className="scroll-reveal max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <s.icon className="w-8 h-8 text-[#C9A84C] mx-auto mb-3" />
                <p className="font-serif text-3xl sm:text-4xl font-bold text-white mb-1">{s.value.includes('+') ? <><AnimatedCounter target={parseInt(s.value)} suffix="+" /></> : s.value === '4.9/5' ? s.value : <AnimatedCounter target={parseInt(s.value)} />}</p>
                <p className="text-[#DFF3EC] text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-[#F9F7F2]">
        <div ref={ref4} className="scroll-reveal max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <BadgeInline className="mb-4 bg-[#DFF3EC] text-[#0F5A47]">Notre équipe</BadgeInline>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#08382D]">Fondée par des passionnés</h2>
            <p className="mt-4 text-gray-600 max-w-xl mx-auto">Du Coran et du numérique, réunis pour éclairer des vies à travers le monde.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <Card key={member.name} className="overflow-hidden border-[#D1E7DE] text-center">
                <div className="bg-[#DFF3EC] px-6 py-8">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full font-serif text-2xl font-bold text-white" style={{ backgroundColor: member.color }}>
                    {member.initials}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-serif text-lg font-semibold text-[#08382D]">{member.name}</h3>
                  <p className="text-sm font-medium text-[#0F5A47]">{member.role}</p>
                  <div className="mt-4 flex justify-center gap-3">
                    
                    <ExternalLink className="h-4 w-4 cursor-pointer text-gray-400 hover:text-[#0F5A47]" />
                    <Mail className="h-4 w-4 cursor-pointer text-gray-400 hover:text-[#0F5A47]" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#DFF3EC] px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#08382D] mb-4">
            Rejoignez <span className="text-[#0F5A47]">Irtaqii</span>
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Ensemble, éclairons des vies par l&apos;apprentissage du Coran.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-[#0F5A47] text-white hover:bg-[#08382D] font-bold px-8 py-5 rounded-full">
                Commencer gratuitement <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/tutor/apply">
              <Button size="lg" variant="outline" className="border-[#0F5A47] text-[#0F5A47] hover:bg-[#0F5A47] hover:text-white font-bold px-8 py-5 rounded-full">
                Devenir tuteur
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}