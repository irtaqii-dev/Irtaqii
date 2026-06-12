"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  HelpCircle,
  ArrowRight,
  Send,
  Clock,
  Users,
  ChevronDown,
  Shield,
  Menu,
  X,
  Globe,
  ExternalLink,
  CheckCircle,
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

const faqQuick = [
  { q: "How do I book my first lesson?", a: "Create a free account, browse our certified tutors, and schedule your first session in minutes.", link: "/faq" },
  { q: "What are the payment options?", a: "We accept all major credit cards through Stripe. You can purchase credit packs starting from $50.", link: "/faq" },
  { q: "How do I become a tutor?", a: "Apply through our tutor application page. We review all applications within 48 hours.", link: "/tutor/apply" },
];

const offices = [
  { city: "Wyoming, USA", address: "30 N Gould St STE R, Sheridan, WY 82801", email: "contact@irtaqii.com" },
  { city: "Casablanca, Morocco", address: "Boulevard Mohammed VI, Casablanca 20100", email: "contact@irtaqii.com" },
];

export default function ContactPage() {
  const ref = useScrollReveal();

  return (
    <main className="min-h-screen bg-[#F9F7F2]">
      <Navbar />
      <PageHero title="Contactez-nous" breadcrumb="Accueil > Contact" />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card className="border-[#D1E7DE]">
                <CardContent className="p-8">
                  <h2 className="font-serif text-2xl font-bold text-[#08382D]">Envoyez-nous un message</h2>
                  <p className="mt-2 text-gray-600">Remplissez le formulaire ci-dessous et nous vous répondrons sous 24 heures.</p>
                  <form className="mt-8 space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor="name" className="block text-sm font-medium text-[#08382D]">Nom complet</label>
                        <input id="name" placeholder="Votre nom" className="flex h-10 w-full rounded-md border border-[#D1E7DE] bg-white px-3 py-2 text-sm text-[#1A1A1A] placeholder:text-gray-400 focus:border-[#C9A84C] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30" />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="block text-sm font-medium text-[#08382D]">Adresse email</label>
                        <input id="email" type="email" placeholder="vous@exemple.com" className="flex h-10 w-full rounded-md border border-[#D1E7DE] bg-white px-3 py-2 text-sm text-[#1A1A1A] placeholder:text-gray-400 focus:border-[#C9A84C] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="subject" className="block text-sm font-medium text-[#08382D]">Sujet</label>
                      <select id="subject" className="flex h-10 w-full rounded-md border border-[#D1E7DE] bg-white px-3 py-2 text-sm text-[#1A1A1A] focus:border-[#C9A84C] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30">
                        <option>Question générale</option>
                        <option>Support technique</option>
                        <option>Devenir tuteur</option>
                        <option>Problème de paiement</option>
                        <option>Signalement</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="block text-sm font-medium text-[#08382D]">Message</label>
                      <textarea id="message" rows={6} placeholder="Décrivez votre demande..." className="flex w-full rounded-md border border-[#D1E7DE] bg-white px-3 py-2 text-sm text-[#1A1A1A] placeholder:text-gray-400 focus:border-[#C9A84C] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30" />
                    </div>
                    <Button type="submit" size="lg" className="bg-[#0F5A47] text-white hover:bg-[#08382D]">
                      <Send className="mr-2 h-4 w-4" /> Envoyer
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-[#D1E7DE]">
                <CardContent className="p-6">
                  <Mail className="h-6 w-6 text-[#0F5A47]" />
                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#08382D]">Email</h3>
                  <p className="mt-1 text-sm text-gray-600">Réponse sous 24h</p>
                  <a href="mailto:contact@irtaqii.com" className="mt-1 text-sm font-medium text-[#0F5A47] hover:underline">contact@irtaqii.com</a>
                  <p className="mt-3 text-sm text-gray-600">Support tuteurs</p>
                  <a href="mailto:tutors@irtaqii.com" className="text-sm font-medium text-[#0F5A47] hover:underline">tutors@irtaqii.com</a>
                </CardContent>
              </Card>
              <Card className="border-[#D1E7DE]">
                <CardContent className="p-6">
                  <Phone className="h-6 w-6 text-[#0F5A47]" />
                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#08382D]">Téléphone</h3>
                  <a href="tel:+13075551234" className="mt-1 text-sm font-medium text-[#0F5A47] hover:underline">+1 (307) 555-1234</a>
                </CardContent>
              </Card>
              <Card className="border-[#D1E7DE]">
                <CardContent className="p-6">
                  <MapPin className="h-6 w-6 text-[#0F5A47]" />
                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#08382D]">Adresse</h3>
                  <p className="mt-1 text-sm text-gray-600">Irtaqii LLC</p>
                  <p className="text-sm text-gray-600">30 N Gould St STE R</p>
                  <p className="text-sm text-gray-600">Sheridan, WY 82801, USA</p>
                </CardContent>
              </Card>
              <Card className="border-[#D1E7DE]">
                <CardContent className="p-6">
                  <Clock className="h-6 w-6 text-[#0F5A47]" />
                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#08382D]">Horaires</h3>
                  <p className="mt-1 text-sm text-gray-600">Lun - Ven : 9h - 18h (EST)</p>
                  <p className="text-sm text-gray-600">Sam - Dim : Support email</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ rapide */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div ref={ref} className="scroll-reveal max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <BadgeInline className="mb-4 bg-[#DFF3EC] text-[#0F5A47]">Questions fréquentes</BadgeInline>
            <h2 className="font-serif text-3xl font-bold text-[#08382D]">Réponses rapides</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {faqQuick.map((item) => (
              <Card key={item.q} className="border-[#D1E7DE]">
                <CardContent className="p-6">
                  <HelpCircle className="h-6 w-6 text-[#C9A84C]" />
                  <h3 className="mt-3 font-semibold text-[#08382D]">{item.q}</h3>
                  <p className="mt-2 text-sm text-gray-600">{item.a}</p>
                  <Link href={item.link} className="mt-3 inline-flex items-center text-sm font-medium text-[#0F5A47] hover:underline">En savoir plus <ArrowRight className="ml-1 h-3 w-3" /></Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#DFF3EC] px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl font-bold text-[#08382D] mb-4">Prêt à commencer ?</h2>
          <p className="text-gray-700 mb-6">Réservez votre premier cours dès maintenant.</p>
          <Link href="/register">
            <Button size="lg" className="bg-[#0F5A47] text-white hover:bg-[#08382D] font-bold px-8 py-5 rounded-full">
              Réserver un cours <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}