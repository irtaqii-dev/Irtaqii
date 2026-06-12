"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Shield,
  ShieldCheck,
  Video,
  UserCheck,
  GraduationCap,
  Bell,
  Eye,
  AlertTriangle,
  ExternalLink,
  Mail,
  ArrowRight,
  Lock,
  FileCheck,
  MessageSquareWarning,
  Menu,
  X,
  Globe,
} from "lucide-react";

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
                      <a href={link.href} className="text-white/50 hover:text-[#C9A84C] text-sm transition-colors">{link.label}</a>
                    ) : (
                      <Link href={link.href} scroll={false} className="text-white/50 hover:text-[#C9A84C] text-sm transition-colors">{link.label}</Link>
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
            <div className="flex items-center gap-2 text-white/40 text-sm"><Shield className="w-4 h-4" /><span>Secure payments powered by</span><span className="text-white font-bold">Stripe</span></div>
            <div className="flex items-center gap-2 text-white/40 text-sm"><span className="hover:text-[#C9A84C] cursor-pointer transition-colors">FR</span><span>|</span><span className="hover:text-[#C9A84C] cursor-pointer transition-colors">EN</span><span>|</span><span className="hover:text-[#C9A84C] cursor-pointer transition-colors">AR</span></div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function PageHero({ title, breadcrumb }: { title: string; breadcrumb: string }) {
  return (
    <section className="relative overflow-hidden bg-[#0F5A47] px-4 pt-32 pb-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-[#C9A84C]" />
        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-[#C9A84C]" />
      </div>
      <div className="relative mx-auto max-w-4xl text-center">
        <p className="text-[#E8D5A3] text-sm tracking-[0.2em] uppercase mb-4 font-medium">{breadcrumb}</p>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h1>
        <div className="islamic-divider max-w-xs mx-auto mt-6 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-[#C9A84C]/50" /><div className="w-2 h-2 rotate-45 border border-[#C9A84C]" /><div className="h-px w-12 bg-[#C9A84C]/50" />
        </div>
      </div>
    </section>
  );
}

const verificationSteps = [
  { icon: FileCheck, title: "Vérification d'identité", desc: "Pièce d'identité officielle vérifiée pour chaque tuteur avant tout accès à la plateforme." },
  { icon: ShieldCheck, title: "Background check", desc: "Vérification des antécédents criminels dans le pays de résidence du tuteur." },
  { icon: Video, title: "Entretien vidéo obligatoire", desc: "Entretien face-à-face avec notre équipe pédagogique pour évaluer le professionnalisme." },
  { icon: GraduationCap, title: "Formation protection enfance", desc: "Formation obligatoire sur la protection de l'enfance, la sécurité en ligne et les procédures de signalement." },
];

const techMeasures = [
  { icon: Video, title: "Cours enregistrés (optionnel)", desc: "Avec le consentement explicite des parents, les sessions peuvent être enregistrées et stockées de manière chiffrée pendant 30 jours." },
  { icon: Lock, title: "Messagerie surveillée", desc: "Toute communication entre tuteur et élève passe par notre plateforme. Aucun contact externe (email, téléphone, réseaux sociaux) n'est autorisé." },
  { icon: MessageSquareWarning, title: "Signalement intégré", desc: "Un bouton 'Signaler' est visible pendant chaque cours, permettant un signalement immédiat et anonyme si nécessaire." },
  { icon: Eye, title: "Supervision parentale", desc: "Les parents peuvent rejoindre les cours en mode écoute et consultent l'historique complet des sessions." },
];

const conductRules = [
  { icon: UserCheck, title: "Pour les tuteurs", desc: "Jamais seul avec un mineur sans présence parentale virtuelle. Tenue professionnelle appropriée. Langage strictement éducatif et respectueux. Aucune demande d'informations personnelles." },
  { icon: Shield, title: "Pour les parents", desc: "Supervision recommandée pour les enfants de moins de 13 ans. Vérification régulière de l'historique des cours. Signalement immédiat de tout comportement suspect." },
];

export default function ChildSafetyPage() {
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();

  return (
    <main className="min-h-screen bg-[#F9F7F2]">
      <Navbar />
      <PageHero title="Sécurité des Enfants" breadcrumb="Accueil > Sécurité enfants" />

      {/* Engagement */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="mx-auto h-12 w-12 text-[#0F5A47] mb-4" />
          <h2 className="font-serif text-3xl font-bold text-[#08382D] mb-4">
            La protection des mineurs est notre <span className="text-[#C9A84C]">priorité absolue</span>
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Chez Irtaqii, nous avons mis en place un système de sécurité multi-couches pour garantir 
            que chaque enfant apprenne dans un environnement sûr, surveillé et contrôlé. 
            Nous sommes conformes aux standards internationaux de protection de l&apos;enfance en ligne.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <BadgeInline className="bg-[#C9A84C]/15 text-[#8B6F1E] font-bold">COPPA Compliant</BadgeInline>
            <BadgeInline className="bg-green-100 text-green-700">Zero Tolerance</BadgeInline>
          </div>
        </div>
      </section>

      {/* Vérification tuteurs */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div ref={ref1} className="scroll-reveal max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <BadgeInline className="mb-4 bg-[#DFF3EC] text-[#0F5A47]">Vérification des tuteurs</BadgeInline>
            <h2 className="font-serif text-3xl font-bold text-[#08382D]">Processus de vérification en <span className="text-[#C9A84C]">4 étapes</span></h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {verificationSteps.map((step, i) => (
              <Card key={step.title} className="relative border-[#D1E7DE]">
                <div className="absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0F5A47] font-bold text-white text-sm">{i + 1}</div>
                <CardContent className="p-6 pt-8">
                  <step.icon className="h-8 w-8 text-[#0F5A47] mb-3" />
                  <h3 className="font-serif text-lg font-semibold text-[#08382D] mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mesures techniques */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div ref={ref2} className="scroll-reveal max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <BadgeInline className="mb-4 bg-[#DFF3EC] text-[#0F5A47]">Mesures techniques</BadgeInline>
            <h2 className="font-serif text-3xl font-bold text-[#08382D]">Sécurité intégrée à <span className="text-[#C9A84C]">chaque cours</span></h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {techMeasures.map((feat) => (
              <Card key={feat.title} className="border-[#D1E7DE]">
                <CardContent className="flex gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#DFF3EC]">
                    <feat.icon className="h-6 w-6 text-[#0F5A47]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#08382D] mb-1">{feat.title}</h3>
                    <p className="text-gray-600 text-sm">{feat.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Règles de conduite */}
      <section className="bg-[#DFF3EC] px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl font-bold text-[#08382D]">Règles de conduite</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {conductRules.map((rule) => (
              <Card key={rule.title} className="border-[#D1E7DE]">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F5A47]">
                      <rule.icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#08382D]">{rule.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{rule.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Signalement */}
      <section className="bg-[#0F5A47] px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <AlertTriangle className="mx-auto h-10 w-10 text-[#C9A84C] mb-4" />
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Signalez un <span className="text-[#C9A84C]">problème</span>
          </h2>
          <p className="text-lg text-[#DFF3EC] mb-8">
            Si vous êtes témoin ou victime d&apos;un comportement inapproprié, signalez-le immédiatement. 
            Nous répondons sous <strong>24 heures</strong> et prenons des mesures immédiates en cas de doute, 
            incluant la suspension du tuteur concerné pendant l&apos;enquête.
          </p>
          <div className="grid gap-4 sm:grid-cols-3 mb-10">
            {[
              "Bouton de signalement intégré à chaque cours",
              "Option de signalement anonyme disponible",
              "Suspension immédiate du tuteur en cas de doute",
            ].map((item) => (
              <div key={item} className="rounded-lg bg-[#08382D] p-4 text-sm text-[#DFF3EC]">{item}</div>
            ))}
          </div>
          <a href="mailto:safety@irtaqii.com" className="inline-block">
            <Button size="lg" className="bg-[#C9A84C] text-[#08382D] hover:bg-[#E8D5A3] font-bold px-8 py-5 rounded-full">
              <Mail className="mr-2 h-4 w-4" /> safety@irtaqii.com
            </Button>
          </a>
        </div>
      </section>

      {/* Contact */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-2xl font-bold text-[#08382D] mb-4">Conformité internationale</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Irtaqii LLC, Wyoming, USA, s&apos;engage à respecter les standards internationaux de protection 
            de l&apos;enfance en ligne, incluant le COPPA (USA), le RGPD (UE), et les recommandations du 
            <a href="https://www.missingkids.org" target="_blank" rel="noopener noreferrer" className="text-[#0F5A47] hover:underline"> National Center for Missing & Exploited Children</a>.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: "NCMEC", url: "https://www.missingkids.org" },
              { name: "ConnectSafely", url: "https://www.connectsafely.org" },
              { name: "Common Sense Media", url: "https://www.commonsensemedia.org" },
            ].map((org) => (
              <a key={org.name} href={org.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 rounded-lg border border-[#D1E7DE] bg-white px-5 py-3 hover:border-[#0F5A47]">
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-[#0F5A47]" />
                <span className="font-semibold text-[#08382D] text-sm">{org.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#DFF3EC] px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl font-bold text-[#08382D] mb-4">Votre enfant mérite l&apos;environnement d&apos;apprentissage le plus <span className="text-[#0F5A47]">sûr</span></h2>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-[#0F5A47] text-white hover:bg-[#08382D] font-bold px-8 py-5 rounded-full">
                Créer un compte Parent <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/privacy">
              <Button size="lg" variant="outline" className="border-[#0F5A47] text-[#0F5A47] hover:bg-[#0F5A47] hover:text-white font-bold px-8 py-5 rounded-full">
                Lire la Politique de Confidentialité
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}