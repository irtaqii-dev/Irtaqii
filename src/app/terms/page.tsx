"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Mail,
  BookOpen,
  Users,
  CreditCard,
  Shield,
  AlertTriangle,
  Lock,
  Globe,
  Menu,
  X,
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
    id: "definitions",
    title: "1. Définitions",
    icon: BookOpen,
    content: `• **Irtaqii** : désigne Irtaqii LLC, société enregistrée dans l'État du Wyoming, USA.

• **Plateforme** : le site web irtaqii.com et tous les services associés.

• **Tuteur** : contractant indépendant fournissant des services d'éducation coranique via la Plateforme.

• **Élève** : utilisateur réservant et recevant des cours auprès des Tuteurs.

• **Parent** : utilisateur créant et gérant un compte Élève pour le compte d'un mineur.

• **Crédit** : monnaie virtuelle utilisée pour réserver des cours. 1 Crédit = 1 heure de cours.`,
  },
  {
    id: "acceptation",
    title: "2. Acceptation des CGU",
    icon: FileText,
    content: `En accédant ou en utilisant la Plateforme Irtaqii, vous acceptez d'être lié par ces Conditions Générales d'Utilisation. Si vous n'acceptez pas ces CGU, vous ne pouvez pas utiliser la Plateforme.

Ces CGU constituent un contrat juridiquement contraignant entre vous et Irtaqii LLC. Nous nous réservons le droit de modifier ces CGU à tout moment. L'utilisation continue après les modifications constitue l'acceptation.`,
  },
  {
    id: "inscription",
    title: "3. Inscription et compte",
    icon: Users,
    content: `**Âge minimum** : Vous devez avoir au moins 18 ans pour créer un compte, ou 13 ans avec le consentement vérifiable d'un parent. Les parents ou tuteurs légaux peuvent créer et gérer des comptes pour le compte de mineurs.

**Compte Parent** : Pour les enfants de moins de 13 ans, un compte Parent est obligatoire. Le Parent consent à la collecte des données de l'enfant et supervise toutes les activités.

**Informations exactes** : Vous devez fournir des informations exactes, complètes et à jour. Vous êtes responsable de la confidentialité de vos identifiants.

Vous ne pouvez pas créer plusieurs comptes pour une même personne, partager vos identifiants, ou utiliser de fausses informations.`,
  },
  {
    id: "services",
    title: "4. Services proposés",
    icon: BookOpen,
    content: `Irtaqii fournit une place de marché en ligne mettant en relation Élèves et Tuteurs coraniques certifiés. Nos services incluent :

• **Cours live 1-to-1** : sessions vidéo en direct via Google Meet intégré
• **Réservation** : parcourir, filtrer et réserver des cours avec des Tuteurs vérifiés
• **Messagerie** : communication sécurisée entre Élèves et Tuteurs via la Plateforme
• **Suivi de progression** : outils de tableau de bord pour suivre l'apprentissage
• **Contrôles parentaux** : outils de surveillance pour les parents d'élèves mineurs

Nous ne fournissons pas de contenu éducatif nous-mêmes. Tout l'enseignement est dispensé par des Tuteurs indépendants.`,
  },
  {
    id: "obligations-tuteurs",
    title: "5. Obligations des tuteurs",
    icon: Users,
    content: `Les Tuteurs sur Irtaqii sont des contractants indépendants. En enseignant sur la Plateforme, les Tuteurs s'engagent à :

• Maintenir des qualifications et credentials exacts
• Dispenser les cours professionnellement, ponctuellement, et préparés
• Utiliser uniquement des matériaux d'enseignement adaptés à l'âge
• Respecter la vie privée des Élèves et ne jamais les contacter hors Plateforme
• Compléter les cours comme prévu ou fournir un préavis d'annulation de 24 heures
• Répondre aux messages dans les 48 heures
• Maintenir une connexion internet fiable et un environnement d'enseignement approprié

Les Tuteurs sont seuls responsables du contenu éducatif qu'ils fournissent.`,
  },
  {
    id: "obligations-eleves",
    title: "6. Obligations des élèves",
    icon: Users,
    content: `Tous les utilisateurs doivent se comporter de manière professionnelle et respectueuse. Il est strictement interdit de :

• Harceler, discriminer, ou comportement abusif envers les Tuteurs, Élèves, ou staff
• Partager du contenu inapproprié, offensant, ou illégal pendant les cours
• Échanger des coordonnées personnelles pour communiquer hors Plateforme
• Enregistrer les cours sans le consentement exprès de tous les participants
• Tenter de contourner les frais de la Plateforme en organisant des cours hors Plateforme

Les violations peuvent entraîner une suspension immédiate du compte et une action légale.`,
  },
  {
    id: "paiements",
    title: "7. Paiements et crédits",
    icon: CreditCard,
    content: `**Crédits** : Vous pouvez acheter des packs de crédits ($50, $100, $200) via notre processeur de paiement Stripe. Les crédits sont non transférables et non remboursables sauf comme indiqué dans notre Politique de Remboursement.

**Tarification** :
• Cours de 30 minutes : $15 USD
• Cours de 60 minutes : $25 USD

**Commission Irtaqii** : Nous retenons une commission de 25% sur chaque paiement de cours. Les 75% restants sont versés au Tuteur.

**Traitement des paiements** : Stripe gère tous les traitements de paiement. Nous ne stockons pas les informations de votre carte de paiement.`,
  },
  {
    id: "annulation",
    title: "8. Annulation et remboursement",
    icon: AlertTriangle,
    content: `**Annulation par l'Élève** :
• Plus de 24h avant le cours : crédit conservé
• Moins de 24h avant le cours : crédit déduit
• Moins de 2h avant le cours : crédit déduit, pénalité possible après répétition

**Annulation par le Tuteur** :
• Plus de 24h avant : cours reporté, crédit conservé
• Moins de 24h avant : crédit remboursé + 1 crédit bonus offert

**No-show Tuteur** : remboursement complet + 1 crédit bonus

Consultez notre Politique de Remboursement complète pour plus de détails.`,
  },
  {
    id: "propriete-intellectuelle",
    title: "9. Propriété intellectuelle",
    icon: Lock,
    content: `**Contenu Irtaqii** : Tout le contenu de la Plateforme, incluant logos, designs, textes, graphiques, et logiciels, est la propriété d'Irtaqii LLC et protégé par les lois sur le droit d'auteur et les marques.

**Contenu Tuteur** : Les Tuteurs conservent la propriété des matériaux d'enseignement originaux qu'ils créent. En téléchargeant du contenu, les Tuteurs accordent à Irtaqii une licence non exclusive.

**Contenu Élève** : Les enregistrements de cours (quand activés) sont la propriété conjointe de l'Élève/Parent et d'Irtaqii.`,
  },
  {
    id: "responsabilite",
    title: "10. Limitation de responsabilité",
    icon: Shield,
    content: `Irtaqii fournit la Plateforme « en l'état ». Dans la mesure maximale permise par la loi :

• Nous ne sommes pas responsables des dommages indirects, incidents, spéciaux, consécutifs, ou punitifs
• Notre responsabilité totale ne dépassera pas le montant que vous avez payé à Irtaqii dans les 12 mois précédant la réclamation
• Nous ne sommes pas responsables du contenu, de l'exactitude, ou des méthodes des Tuteurs
• Nous ne garantissons pas un accès continu, ininterrompu, ou sécurisé à la Plateforme

Rien dans ces CGU ne limite la responsabilité pour décès, blessures personnelles, fraude, ou toute autre responsabilité qui ne peut être exclue selon le droit applicable.`,
  },
  {
    id: "resiliation",
    title: "11. Résiliation",
    icon: AlertTriangle,
    content: `Nous pouvons suspendre ou résilier votre compte immédiatement pour :

• Violation de ces CGU ou de toute politique de la Plateforme
• Activité frauduleuse ou illégale
• Inactivité prolongée (12+ mois)
• Comportement mettant en danger d'autres utilisateurs, particulièrement des enfants

Vous pouvez résilier votre compte à tout moment via les paramètres de votre compte ou en contactant support@irtaqii.com.`,
  },
  {
    id: "droit-applicable",
    title: "12. Droit applicable",
    icon: Globe,
    content: `Ces CGU sont régies par et interprétées conformément aux lois de l'État du Wyoming, États-Unis, sans égard aux principes de conflit de lois.

Tout litige découlant de ces CGU sera d'abord soumis à une négociation de bonne foi. Si non résolu dans les 30 jours, les litiges seront soumis à un arbitrage exécutoire administré par l'American Arbitration Association (AAA).`,
  },
  {
    id: "contact",
    title: "13. Contact",
    icon: Mail,
    content: `Pour toute question concernant ces CGU :

📧 **Email** : legal@irtaqii.com

📮 **Adresse postale** :
Irtaqii LLC
30 N Gould St STE R
Sheridan, WY 82801
USA

Nous visons à répondre sous 5 jours ouvrés.`,
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F9F7F2]">
      <Navbar />
      <PageHero title="Conditions Générales d'Utilisation" breadcrumb="Accueil > CGU" />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center gap-3 rounded-lg bg-[#DFF3EC] p-4">
            <FileText className="h-6 w-6 shrink-0 text-[#0F5A47]" />
            <p className="text-sm text-[#08382D]">
              Irtaqii LLC, Wyoming, USA — Dernière mise à jour : Juin 2026.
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
                  <div className="whitespace-pre-line leading-relaxed text-gray-700">{s.content}</div>
                </div>
              ))}

              <Card className="mt-8 border-[#D1E7DE]">
                <CardContent className="flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left">
                  <div className="rounded-full bg-[#DFF3EC] p-4"><Mail className="h-6 w-6 text-[#0F5A47]" /></div>
                  <div className="flex-1">
                    <h3 className="font-serif text-lg font-semibold text-[#08382D]">Questions sur nos CGU ?</h3>
                    <p className="mt-1 text-gray-600">Notre équipe juridique est à votre disposition.</p>
                  </div>
                  <a href="mailto:legal@irtaqii.com"><Button className="bg-[#0F5A47] text-white hover:bg-[#08382D]">Contacter le juridique</Button></a>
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