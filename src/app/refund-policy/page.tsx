"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  RefreshCw,
  Clock,
  AlertTriangle,
  CheckCircle,
  Mail,
  ArrowRight,
  Shield,
  Menu,
  X,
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

const cancellationRows = [
  { scenario: "Annulation élève > 24h avant le cours", result: "Crédit conservé", icon: CheckCircle, color: "text-green-600" },
  { scenario: "Annulation élève < 24h avant le cours", result: "Crédit déduit", icon: Clock, color: "text-yellow-600" },
  { scenario: "Annulation élève < 2h avant le cours", result: "Crédit déduit + pénalité possible", icon: AlertTriangle, color: "text-red-500" },
  { scenario: "Annulation tuteur > 24h avant le cours", result: "Cours reporté, crédit conservé", icon: CheckCircle, color: "text-green-600" },
  { scenario: "Annulation tuteur < 24h avant le cours", result: "Crédit remboursé + 1 crédit bonus", icon: CheckCircle, color: "text-green-600" },
  { scenario: "No-show tuteur (absence non justifiée)", result: "Remboursement complet + 1 crédit bonus", icon: CheckCircle, color: "text-green-600" },
];

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F9F7F2]">
      <Navbar />
      <PageHero title="Politique de Remboursement" breadcrumb="Accueil > Remboursement" />

      {/* Garantie */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="border-[#D1E7DE]">
            <CardContent className="p-8 text-center">
              <RefreshCw className="h-10 w-10 text-[#0F5A47] mx-auto mb-4" />
              <h2 className="font-serif text-2xl font-bold text-[#08382D] mb-2">Garantie Satisfaction 7 Jours</h2>
              <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
                Votre premier cours ne vous satisfait pas ? Contactez-nous dans les 7 jours suivant votre première réservation et nous vous rembourserons intégralement ou vous recréditerons, selon votre préférence. Sans question, sans condition.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Tableau des conditions */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center font-serif text-3xl font-bold text-[#08382D] mb-2">Conditions de remboursement</h2>
          <p className="text-center text-gray-600 mb-10">Le montant du remboursement dépend de qui annule et du délai de préavis.</p>

          <div className="overflow-hidden rounded-xl border border-[#D1E7DE]">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#0F5A47] text-white">
                  <tr>
                    <th className="px-6 py-4 font-serif text-sm">Scénario</th>
                    <th className="px-6 py-4 font-serif text-sm">Résultat</th>
                    <th className="px-6 py-4 font-serif text-sm w-16"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D1E7DE]">
                  {cancellationRows.map((row, i) => (
                    <tr key={i} className="bg-white hover:bg-[#F9F7F2]">
                      <td className="px-6 py-5 font-medium text-[#08382D] text-sm">{row.scenario}</td>
                      <td className="px-6 py-5 text-gray-700 text-sm">{row.result}</td>
                      <td className="px-6 py-5"><row.icon className={`h-5 w-5 ${row.color}`} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 rounded-lg bg-[#DFF3EC] p-4 text-sm text-[#08382D]">
            <strong>Note :</strong> Les remboursements sont préférentiellement émis sous forme de crédits Irtaqii, utilisables pour réserver de nouveaux cours avec n&apos;importe quel tuteur. Les remboursements en espèces sont traités sous 5 à 10 jours ouvrés.
          </div>
        </div>
      </section>

      {/* Procédure */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-[#08382D] text-center mb-10">Procédure de remboursement</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { step: "1", title: "Contactez-nous", desc: "Envoyez un email à contact@irtaqii.com avec votre numéro de réservation et la raison du remboursement.", icon: Mail },
              { step: "2", title: "Examen", desc: "Notre équipe examine votre demande sous 48h ouvrés. Nous pouvons vous contacter pour plus de détails.", icon: Clock },
              { step: "3", title: "Remboursement", desc: "Une fois approuvé, le remboursement est traité sous 5 à 10 jours ouvrés sur votre méthode de paiement originale.", icon: RefreshCw },
            ].map((item) => (
              <Card key={item.step} className="border-[#D1E7DE] text-center">
                <CardContent className="p-6">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#0F5A47] text-white font-bold text-sm mb-4">{item.step}</div>
                  <item.icon className="mx-auto h-6 w-6 text-[#0F5A47] mb-3" />
                  <h3 className="font-serif text-lg font-semibold text-[#08382D] mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Exceptions */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-4 rounded-xl border border-yellow-200 bg-yellow-50 p-6">
            <AlertTriangle className="h-6 w-6 text-yellow-600 shrink-0 mt-1" />
            <div>
              <h3 className="font-serif text-lg font-semibold text-yellow-800 mb-2">Exceptions</h3>
              <p className="text-yellow-700 text-sm leading-relaxed">
                En cas d&apos;abus répété des politiques d&apos;annulation, de fraude documentée, ou de comportement violant nos CGU, Irtaqii se réserve le droit de refuser un remboursement et/ou de suspendre le compte de l&apos;utilisateur concerné. Chaque cas est examiné individuellement avec équité.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#DFF3EC] px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl font-bold text-[#08382D] mb-2">Avez-vous une question ?</h2>
          <p className="text-gray-700 mb-6">Notre équipe de support est disponible pour vous aider.</p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-[#0F5A47] text-white hover:bg-[#08382D] font-bold px-8 py-5 rounded-full">
                Contactez-nous <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/faq">
              <Button size="lg" variant="outline" className="border-[#0F5A47] text-[#0F5A47] hover:bg-[#0F5A47] hover:text-white font-bold px-8 py-5 rounded-full">
                Consulter la FAQ
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}