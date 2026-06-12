"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Search,
  HelpCircle,
  ArrowRight,
  MessageCircle,
  ChevronDown,
  BookOpen,
  Users,
  CreditCard,
  Wrench,
  Shield,
  Menu,
  X,
  Mail,
  Globe,
  ExternalLink,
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

function SimpleAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={i} className="rounded-xl border border-[#D1E7DE] bg-white px-6">
            <button onClick={() => setOpenIndex(isOpen ? null : i)} className="flex w-full items-center justify-between py-5 text-left">
              <span className="font-semibold text-[#08382D] text-sm sm:text-base">{item.q}</span>
              <ChevronDown className={`h-5 w-5 shrink-0 text-[#5A7A6F] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen && <div className="pb-5 leading-relaxed text-gray-600 text-sm">{item.a}</div>}
          </div>
        );
      })}
    </div>
  );
}

const categories = [
  {
    key: "students",
    label: "Pour les élèves",
    icon: BookOpen,
    questions: [
      { q: "Comment réserver un cours ?", a: "Créez un compte gratuit, parcourez les profils de nos tuteurs certifiés, choisissez votre créneau horaire et réservez en quelques clics. Vous recevrez une confirmation par email avec le lien de connexion." },
      { q: "Comment choisir mon tuteur ?", a: "Filtrez par matière, langue, pays, disponibilité et prix. Chaque tuteur a un profil détaillé avec vidéo de présentation, avis vérifiés et badges de compétences." },
      { q: "Que se passe-t-il si je suis absent ?", a: "Si vous annulez plus de 24h à l'avance, vos crédits sont conservés. Moins de 24h : crédit déduit. Moins de 2h : crédit déduit et pénalité possible après répétition." },
      { q: "Puis-je changer de tuteur ?", a: "Oui, à tout moment. Vos crédits restent sur votre compte et peuvent être utilisés avec n'importe quel tuteur de la plateforme." },
    ],
  },
  {
    key: "tutors",
    label: "Pour les tuteurs",
    icon: Users,
    questions: [
      { q: "Comment devenir tuteur sur Irtaqii ?", a: "Postulez via notre formulaire en ligne. Notre équipe vérifie votre identité, vos qualifications et réalise un entretien vidéo. Le processus prend 3 à 5 jours ouvrés." },
      { q: "Quelle commission prend Irtaqii ?", a: "Irtaqii retient une commission de 25% sur chaque cours. Vous recevez 75% de votre tarif horaire. Pas de frais d'inscription ni d'abonnement mensuel." },
      { q: "Comment fixer mon tarif ?", a: "Vous définissez votre propre tarif horaire lors de l'inscription. Nos tuteurs facturent généralement entre $15 et $50 par heure selon leur expérience et spécialités." },
      { q: "Comment suis-je payé ?", a: "Les paiements sont traités automatiquement via Stripe. Vous recevez votre revenu chaque semaine sur votre compte bancaire enregistré." },
    ],
  },
  {
    key: "payment",
    label: "Paiement & Crédits",
    icon: CreditCard,
    questions: [
      { q: "Comment fonctionnent les crédits ?", a: "1 crédit = 1 heure de cours. Vous achetez des packs de crédits ($50, $100, $200) et les utilisez pour réserver des cours avec n'importe quel tuteur." },
      { q: "Quels modes de paiement acceptez-vous ?", a: "Nous acceptons les cartes de crédit/débit (Visa, Mastercard, AmEx) via Stripe, ainsi que Apple Pay et Google Pay. Tous les paiements sont sécurisés par SSL." },
      { q: "Puis-je obtenir un remboursement ?", a: "Oui, sous conditions. Consultez notre politique de remboursement complète. Les crédits non utilisés peuvent être remboursés dans les 7 jours suivant l'achat." },
      { q: "Les crédits expirent-ils ?", a: "Non, vos crédits ne expirent jamais. Ils restent sur votre compte aussi longtemps que vous le souhaitez." },
    ],
  },
  {
    key: "technical",
    label: "Technique",
    icon: Wrench,
    questions: [
      { q: "Quels navigateurs sont supportés ?", a: "Chrome, Firefox, Safari et Edge (versions récentes). Nous recommandons Chrome pour la meilleure expérience vidéo." },
      { q: "Quelle connexion internet est nécessaire ?", a: "Une connexion stable de minimum 3 Mbps en download et 2 Mbps en upload est recommandée pour une expérience fluide." },
      { q: "Y a-t-il une application mobile ?", a: "Notre application mobile est en cours de développement. En attendant, notre site est fully responsive et fonctionne parfaitement sur mobile." },
      { q: "Comment garantissez-vous la sécurité des enfants ?", a: "Vérification d'identité complète des tuteurs, background checks, cours enregistrables, messagerie surveillée, bouton de signalement intégré. Consultez notre politique dédiée." },
    ],
  },
];

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState<string>("students");
  const [searchQuery, setSearchQuery] = useState("");
  const ref = useScrollReveal();

  const filteredCategories = categories.map(cat => ({
    ...cat,
    questions: cat.questions.filter(q => 
      q.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
      q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(cat => cat.questions.length > 0);

  return (
    <main className="min-h-screen bg-[#F9F7F2]">
      <Navbar />
      <PageHero title="Centre d'aide" breadcrumb="Accueil > FAQ" />

      {/* Search */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#5A7A6F]" />
            <input
              type="text"
              placeholder="Rechercher une question..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-[#D1E7DE] bg-white py-4 pl-12 pr-4 text-sm text-[#1A1A1A] placeholder:text-gray-400 focus:border-[#C9A84C] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30 shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Tabs & Content */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {searchQuery === "" ? (
            <>
              <div className="mb-8 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setActiveTab(cat.key)}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${activeTab === cat.key ? 'bg-[#0F5A47] text-white' : 'bg-white text-[#08382D] border border-[#D1E7DE] hover:border-[#0F5A47]'}`}
                  >
                    <cat.icon className="h-4 w-4" /> {cat.label}
                  </button>
                ))}
              </div>
              {categories.map((cat) => (
                <div key={cat.key} className={activeTab === cat.key ? "block" : "hidden"}>
                  <h2 className="font-serif text-2xl font-bold text-[#08382D] mb-6">{cat.label}</h2>
                  <SimpleAccordion items={cat.questions} />
                </div>
              ))}
            </>
          ) : (
            <div ref={ref} className="scroll-reveal">
              <h2 className="font-serif text-2xl font-bold text-[#08382D] mb-6">Résultats de recherche</h2>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((cat) => (
                  <div key={cat.key} className="mb-8">
                    <h3 className="text-lg font-semibold text-[#0F5A47] mb-4 flex items-center gap-2"><cat.icon className="h-5 w-5" /> {cat.label}</h3>
                    <SimpleAccordion items={cat.questions} />
                  </div>
                ))
              ) : (
                <p className="text-gray-600 text-center py-12">Aucun résultat trouvé pour &ldquo;{searchQuery}&rdquo;.</p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#DFF3EC] px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <MessageCircle className="mx-auto h-10 w-10 text-[#0F5A47] mb-4" />
          <h2 className="font-serif text-2xl font-bold text-[#08382D] mb-2">Vous ne trouvez pas votre réponse ?</h2>
          <p className="text-gray-700 mb-6">Notre équipe de support est là pour vous aider.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-[#0F5A47] text-white hover:bg-[#08382D] font-bold px-8 py-5 rounded-full">
              Contactez-nous <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}