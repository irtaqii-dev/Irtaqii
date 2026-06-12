"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Mail,
  Lock,
  Server,
  UserCheck,
  Cookie,
  FileText,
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

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    icon: FileText,
    content: `Irtaqii LLC (« nous », « notre ») s'engage à protéger votre vie privée. Cette politique explique comment nous collectons, utilisons et protégeons vos données personnelles lorsque vous utilisez notre plateforme (irtaqii.com).

Nous sommes conformes au RGPD pour les utilisateurs de l'Union Européenne et au COPPA pour les utilisateurs de moins de 13 ans.

En utilisant Irtaqii, vous acceptez la collecte et l'utilisation d'informations conformément à cette politique.`,
  },
  {
    id: "donnees-collectees",
    title: "2. Données collectées",
    icon: Server,
    content: `Nous collectons les catégories de données personnelles suivantes :

**Données d'inscription** : Nom, adresse email, âge, pays de résidence, photo de profil, rôle (élève, parent, tuteur).

**Données de paiement** : Le traitement des paiements est entièrement géré par Stripe. Nous ne stockons pas vos numéros de carte bancaire. Nous conservons l'historique des transactions et les soldes de crédits.

**Données de cours** : Historique des leçons, suivi de progression, évaluations des tuteurs, enregistrements de sessions (avec consentement).

**Données techniques** : Adresse IP, type de navigateur, informations sur l'appareil, système d'exploitation, et patterns d'utilisation via cookies et analytics.`,
  },
  {
    id: "utilisation",
    title: "3. Utilisation des données",
    icon: UserCheck,
    content: `Nous utilisons vos données personnelles aux fins suivantes :

• **Fourniture du service** : Mise en relation élèves-tuteurs, planification des cours, traitement des paiements, gestion des crédits.

• **Amélioration** : Analyse des patterns d'utilisation pour améliorer l'expérience utilisateur et optimiser notre algorithme de matching.

• **Communications** : Rappels de cours, mises à jour de la plateforme, offres promotionnelles (avec consentement), notifications de sécurité.

• **Sécurité et vérification** : Vérification de l'identité des tuteurs, prévention de la fraude, sécurité des enfants, conformité légale.`,
  },
  {
    id: "partage",
    title: "4. Partage des données",
    icon: Globe,
    content: `Nous ne vendons jamais vos données personnelles. Nous pouvons les partager dans les circonstances suivantes :

**Avec les tuteurs** : Prénom de l'élève, objectifs d'apprentissage et tranche d'âge sont partagés avec les tuteurs assignés pour personnaliser les cours. Les tuteurs ne reçoivent jamais les coordonnées complètes des élèves.

**Avec Stripe** : Les informations de paiement sont partagées avec Stripe, Inc. uniquement pour le traitement des transactions.

**Prestataires de services** : Hébergeurs cloud (Supabase), outils d'analytics et de support, tous liés par des accords de confidentialité stricts.

**Obligations légales** : Lorsque requis par la loi, une ordonnance judiciaire, ou pour protéger la sécurité des utilisateurs.`,
  },
  {
    id: "securite",
    title: "5. Sécurité",
    icon: Lock,
    content: `Nous mettons en œuvre des mesures de sécurité robustes :

• **Chiffrement** : Toutes les données en transit utilisent le chiffrement TLS 1.3. Les données sensibles au repos sont chiffrées avec AES-256.

• **Infrastructure sécurisée** : Nos serveurs sont hébergés sur Supabase, infrastructure cloud certifiée SOC 2.

• **Contrôles d'accès** : Contrôles d'accès basés sur les rôles limitant l'accès aux données aux seuls personnel autorisé.

• **Audits réguliers** : Audits de sécurité trimestriels et tests de pénétration annuels.

• **Response aux incidents** : Plan de réponse documenté. Notification aux utilisateurs affectés dans les 72 heures en cas de breach.`,
  },
  {
    id: "droits",
    title: "6. Droits des utilisateurs",
    icon: UserCheck,
    content: `Selon votre localisation, vous disposez des droits suivants :

**Droit d'accès** : Obtenir une copie de vos données personnelles.

**Droit de rectification** : Corriger les informations inexactes.

**Droit à l'effacement** : Demander la suppression de vos données, sous réserve des obligations légales de conservation.

**Droit à la portabilité** : Recevoir vos données dans un format structuré.

**Droit d'opposition** : Vous opposer à certains traitements, y compris le marketing direct.

Pour exercer ces droits, contactez-nous à privacy@irtaqii.com. Nous répondons sous 30 jours.`,
  },
  {
    id: "cookies",
    title: "7. Cookies",
    icon: Cookie,
    content: `Nous utilisons des cookies et technologies similaires :

**Cookies essentiels** : Nécessaires au fonctionnement de la plateforme (authentification, sessions, sécurité).

**Cookies d'analytics** : Google Analytics, Mixpanel — pour comprendre l'interaction avec notre plateforme.

**Cookies de préférences** : Mémorisent vos paramètres (langue, fuseau horaire).

Vous pouvez gérer les préférences cookies via les paramètres de votre navigateur. La désactivation des cookies essentiels peut limiter certaines fonctionnalités.`,
  },
  {
    id: "modifications",
    title: "8. Modifications de la politique",
    icon: FileText,
    content: `Nous pouvons mettre à jour cette politique périodiquement.

• **Changements matériels** : Notification par email et affichage sur la plateforme au moins 30 jours avant l'entrée en vigueur.

• **Changements mineurs** : Publiés sur cette page avec une date de révision mise à jour.

L'utilisation continue d'Irtaqii après les changements constitue l'acceptation de la politique mise à jour.`,
  },
  {
    id: "contact",
    title: "9. Contact",
    icon: Mail,
    content: `Pour toute question relative à la vie privée ou pour exercer vos droits, contactez notre DPO :

📧 **Email** : privacy@irtaqii.com

📮 **Adresse postale** :
Irtaqii LLC
Attn: Data Protection Officer
30 N Gould St STE R
Sheridan, WY 82801
USA

Nous visons à répondre sous 48 heures.`,
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F9F7F2]">
      <Navbar />
      <PageHero title="Politique de Confidentialité" breadcrumb="Accueil > Confidentialité" />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center gap-3 rounded-lg bg-[#DFF3EC] p-4">
            <Shield className="h-6 w-6 shrink-0 text-[#0F5A47]" />
            <p className="text-sm text-[#08382D]">
              Irtaqii LLC, Wyoming, USA — Conforme <strong>RGPD</strong>, <strong>CCPA</strong> et <strong>COPPA</strong>. Dernière mise à jour : Juin 2026.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-4">
            <div className="hidden lg:block">
              <div className="sticky top-24 space-y-1">
                <p className="mb-3 font-serif text-xs font-semibold uppercase tracking-wider text-[#08382D]">Sommaire</p>
                {sections.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-600 transition hover:bg-[#DFF3EC] hover:text-[#0F5A47]">
                    <s.icon className="h-3.5 w-3.5" /> {s.title}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 space-y-10">
              {sections.map((s) => (
                <div key={s.id} id={s.id}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#DFF3EC]">
                      <s.icon className="h-5 w-5 text-[#0F5A47]" />
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-[#08382D]">{s.title}</h2>
                  </div>
                  <div className="whitespace-pre-line leading-relaxed text-gray-700 pl-13">{s.content}</div>
                </div>
              ))}

              <Card className="mt-8 border-[#D1E7DE]">
                <CardContent className="flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left">
                  <div className="rounded-full bg-[#DFF3EC] p-4"><Mail className="h-6 w-6 text-[#0F5A47]" /></div>
                  <div className="flex-1">
                    <h3 className="font-serif text-lg font-semibold text-[#08382D]">Questions sur votre vie privée ?</h3>
                    <p className="mt-1 text-gray-600">Notre DPO est là pour vous aider.</p>
                  </div>
                  <a href="mailto:privacy@irtaqii.com"><Button className="bg-[#0F5A47] text-white hover:bg-[#08382D]">Contacter le DPO</Button></a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}