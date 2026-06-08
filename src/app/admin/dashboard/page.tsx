"use client";

import { useState, useMemo } from "react";
import {
  TrendingUp,
  TrendingDown,
  UserCheck,
  Users,
  BookOpen,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Play,
  ChevronRight,
  Search,
  Download,
  MessageSquare,
  Ban,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  CheckCheck,
  FileText,
  Send,
  MoreHorizontal,
  Clock,
  Globe,
  Shield,
  Lock,
  Unlock,
  CreditCard,
  Calendar,
  Bell,
  ChevronDown,
  MapPin,
  Languages,
  Star,
  Briefcase,
  Clock3,
  StickyNote,
  X,
  TrendingUpIcon,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

function Btn({ children, className = "", onClick, variant = "default" }: { children: React.ReactNode; className?: string; onClick?: () => void; variant?: "default" | "outline" | "danger" | "ghost" | "success" }) {
  const base = "inline-flex items-center justify-center rounded-full font-bold transition-all cursor-pointer gap-2";
  const map = {
    default: "gold-btn text-[#08382D] border-0",
    outline: "border-2 border-[#C9A84C] text-[#C9A84C] bg-transparent hover:bg-[#C9A84C]/10",
    danger: "bg-red-500 text-white hover:bg-red-600 border-0",
    ghost: "bg-transparent text-[#0F5A47] hover:bg-[#0F5A47]/10 border-0",
    success: "bg-emerald-600 text-white hover:bg-emerald-700 border-0",
  };
  return <button onClick={onClick} className={`${base} ${map[variant]} ${className}`}>{children}</button>;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white rounded-2xl border border-[#0F5A47]/10 shadow-sm overflow-hidden ${className}`}>{children}</div>;
}

function CardHeader({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`px-5 py-4 border-b border-[#0F5A47]/10 flex items-center justify-between ${className}`}>{children}</div>;
}

function CardContent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}

function BadgeInline({ children, variant = "default" }: { children: React.ReactNode; variant?: "default" | "urgent" | "success" | "warning" | "info" | "neutral" }) {
  const map = { default: "bg-[#DFF3EC] text-[#0F5A47]", urgent: "bg-red-100 text-red-700", success: "bg-emerald-100 text-emerald-700", warning: "bg-amber-100 text-amber-700", info: "bg-sky-100 text-sky-700", neutral: "bg-gray-100 text-gray-600" };
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${map[variant]}`}>{children}</span>;
}

function UserAvatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const sizeMap = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-lg" };
  const gradients = ["from-emerald-400 to-teal-500", "from-amber-400 to-orange-500", "from-sky-400 to-blue-500", "from-rose-400 to-pink-500", "from-violet-400 to-purple-500", "from-cyan-400 to-teal-500"];
  const gradient = gradients[name.length % gradients.length];
  return <div className={`${sizeMap[size]} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold flex-shrink-0`}>{initials}</div>;
}

const statsData = [
  { label: "Revenus", value: "$2,450", change: "+12%", up: true, icon: DollarSign, color: "from-emerald-500 to-teal-600" },
  { label: "Tuteurs", value: "47", change: "+3", up: true, icon: UserCheck, color: "from-amber-500 to-orange-600" },
  { label: "Élèves", value: "312", change: "+28", up: true, icon: Users, color: "from-sky-500 to-blue-600" },
  { label: "Cours", value: "1,247", change: "+156", up: true, icon: BookOpen, color: "from-violet-500 to-purple-600" },
  { label: "Litiges", value: "3", change: "-2", up: false, icon: AlertTriangle, color: "from-red-500 to-rose-600" },
  { label: "Argent bloqué", value: "$600", change: "$420 attente / $180 litige", up: false, icon: Lock, color: "from-orange-500 to-red-600" },
];

const pendingVerifications = [
  { id: 1, name: "Mohamed Al-Farsi", email: "m.alfarsi@email.com", country: "🇦🇪 Émirats Arabes Unis", timezone: "GMT+4", languages: "Arabe, Anglais", specialties: "Tajweed, Hifdh", rate: "$35/h", experience: "8 ans", hasVideo: true, avatar: "MF", bio: "Ijaza en Tajweed de l'université Al-Azhar. 8 ans d'expérience dans l'enseignement du Quran pour enfants et adultes.", availability: "Lun-Ven 08:00-20:00, Sam 09:00-14:00", adminNote: "Vidéo démo excellente. Ijaza vérifiée." },
  { id: 2, name: "Aisha Benali", email: "a.benali@email.com", country: "🇲🇦 Maroc", timezone: "GMT+1", languages: "Arabe, Français", specialties: "Quran enfants, Tajweed", rate: "$28/h", experience: "5 ans", hasVideo: true, avatar: "AB", bio: "Spécialiste de l'enseignement du Quran aux enfants d'âge préscolaire et primaire. Méthode interactive et ludique.", availability: "Lun-Sam 09:00-18:00", adminNote: "Très bonne pédagogie avec les enfants." },
  { id: 3, name: "Omar Khalil", email: "o.khalil@email.com", country: "🇪🇬 Égypte", timezone: "GMT+2", languages: "Arabe, Anglais", specialties: "Tajweed avancé, Ijaza", rate: "$40/h", experience: "12 ans", hasVideo: true, avatar: "OK", bio: "Donneur d'Ijaza avec chaîne de transmission (Sanad) authentique. Expert en Tajweed avancé et Qira'at.", availability: "Lun-Jeu 06:00-22:00", adminNote: "Sanad vérifié. Profil senior recommandé." },
  { id: 4, name: "Fatima Zahra", email: "f.zahra@email.com", country: "🇹🇳 Tunisie", timezone: "GMT+1", languages: "Arabe, Français", specialties: "Hifdh, Mémorisation", rate: "$32/h", experience: "6 ans", hasVideo: false, avatar: "FZ", bio: "Experte en mémorisation du Quran (Hifdh). Accompagnement personnalisé pour la révision et la mémorisation.", availability: "Mar-Dim 10:00-19:00", adminNote: "Pas de vidéo démo — demander." },
  { id: 5, name: "Yusuf Ibrahim", email: "y.ibrahim@email.com", country: "🇸🇦 Arabie Saoudite", timezone: "GMT+3", languages: "Arabe, Anglais, Ourdou", specialties: "Arabe coranique, Tafsir", rate: "$45/h", experience: "10 ans", hasVideo: true, avatar: "YI", bio: "Enseignant d'arabe coranique et de Tafsir. Doctorat en sciences islamiques. Trilingue.", availability: "Lun-Ven 07:00-21:00", adminNote: "Profil très complet. Tarif élevé mais justifié." },
];

const reservationsData = [
  { id: "RES-4521", student: "Famille Al-Rashid", tutor: "Mohamed Al-Farsi", subject: "Tajweed", date: "6 Juin 2026", time: "14:00", duration: "60 min", amount: "$35", status: "confirmée" as const },
  { id: "RES-4520", student: "Sofia Benkiran", tutor: "Aisha Benali", subject: "Quran enfants", date: "6 Juin 2026", time: "16:30", duration: "45 min", amount: "$28", status: "en attente" as const },
  { id: "RES-4519", student: "Omar Farooq", tutor: "Omar Khalil", subject: "Tajweed avancé", date: "6 Juin 2026", time: "10:00", duration: "60 min", amount: "$40", status: "confirmée" as const },
  { id: "RES-4518", student: "Amina Hassan", tutor: "Fatima Zahra", subject: "Hifdh", date: "5 Juin 2026", time: "18:00", duration: "45 min", amount: "$32", status: "terminée" as const },
  { id: "RES-4517", student: "Ibrahim Sulaiman", tutor: "Yusuf Ibrahim", subject: "Arabe coranique", date: "5 Juin 2026", time: "09:00", duration: "60 min", amount: "$45", status: "terminée" as const },
  { id: "RES-4516", student: "Layla Moussaoui", tutor: "Mohamed Al-Farsi", subject: "Tajweed", date: "5 Juin 2026", time: "11:00", duration: "30 min", amount: "$20", status: "annulée" as const },
  { id: "RES-4515", student: "Omar Farooq", tutor: "Aisha Benali", subject: "Quran enfants", date: "4 Juin 2026", time: "15:00", duration: "60 min", amount: "$35", status: "litige" as const },
];

const studentPayments = [
  { id: "TXN-8912", user: "Famille Al-Rashid", type: "payé", amount: "$105", date: "6 Juin", method: "Stripe" },
  { id: "TXN-8911", user: "Sofia Benkiran", type: "payé", amount: "$84", date: "5 Juin", method: "Stripe" },
  { id: "TXN-8910", user: "Omar Farooq", type: "remboursé", amount: "$35", date: "5 Juin", method: "Stripe" },
  { id: "TXN-8909", user: "Amina Hassan", type: "litige", amount: "$32", date: "4 Juin", method: "PayPal" },
];

const tutorPayments = [
  { id: "TXN-7812", tutor: "Mohamed Al-Farsi", type: "payé", amount: "$450", date: "6 Juin" },
  { id: "TXN-7811", tutor: "Aisha Benali", type: "en attente", amount: "$380", date: "5 Juin" },
  { id: "TXN-7810", tutor: "Omar Khalil", type: "bloqué", amount: "$520", date: "5 Juin" },
  { id: "TXN-7809", tutor: "Fatima Zahra", type: "payé", amount: "$290", date: "4 Juin" },
];

const disputesData = [
  { id: "DISP-1243", title: "Absence tuteur — 3 cours manqués", student: "Famille Al-Rashid", tutor: "Mohamed Al-Farsi", amount: "$105", opened: "Il y a 1j", priority: "Haute" as const },
  { id: "DISP-1242", title: "Qualité insuffisante — Tajweed", student: "Sofia Benkiran", tutor: "Aisha Benali", amount: "$28", opened: "Il y a 2j", priority: "Moyenne" as const },
  { id: "DISP-1241", title: "Remboursement demandé — Hifdh", student: "Omar Farooq", tutor: "Omar Khalil", amount: "$70", opened: "Il y a 3j", priority: "Basse" as const },
];

const recentUsersData = [
  { name: "Famille Al-Rashid", role: "Élève", country: "🇫🇷 France", status: "actif", joined: "Il y a 2h" },
  { name: "Mohamed Al-Farsi", role: "Tuteur", country: "🇦🇪 Émirats", status: "en attente", joined: "Il y a 3h" },
  { name: "Sofia Benkiran", role: "Élève", country: "🇨🇦 Canada", status: "actif", joined: "Il y a 5h" },
  { name: "Aisha Benali", role: "Tuteur", country: "🇲🇦 Maroc", status: "actif", joined: "Il y a 6h" },
  { name: "Omar Farooq", role: "Élève", country: "🇬🇧 UK", status: "suspendu", joined: "Il y a 8h" },
  { name: "Yusuf Ibrahim", role: "Tuteur", country: "🇸🇦 Arabie Saoudite", status: "actif", joined: "Il y a 1j" },
];

const alertsData = [
  { id: 1, type: "urgent" as const, message: "5 tuteurs en attente de vérification depuis +24h", action: "Vérifier maintenant" },
  { id: 2, type: "warning" as const, message: "3 litiges nécessitent une intervention admin", action: "Voir les litiges" },
  { id: 3, type: "info" as const, message: "Mise à jour système planifiée : 8 Juin à 02:00 UTC", action: "Détails" },
];

function StatsSection() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {statsData.map((s, i) => (
        <Card key={i} className="card-lift hover:border-[#C9A84C]/40 transition-all">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg`}>
                <s.icon size={18} className="text-white" />
              </div>
              <div className="flex items-center gap-1">
                {s.up ? <ArrowUpRight size={14} className="text-emerald-500" /> : <ArrowDownRight size={14} className="text-red-500" />}
                <span className={`text-xs font-semibold ${s.up ? "text-emerald-600" : "text-red-600"}`}>{s.change}</span>
              </div>
            </div>
            <p className="text-2xl font-bold text-[#08382D]">{s.value}</p>
            <p className="text-xs text-[#0F5A47]/60 mt-0.5">{s.label}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function VerificationsSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [profileId, setProfileId] = useState<number | null>(null);
  const [rejectId, setRejectId] = useState<number | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const activeTutor = profileId ? pendingVerifications.find(t => t.id === profileId) : null;

  return (
    <Card className="lg:col-span-2 border-amber-200">
      <CardHeader className="bg-amber-50/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
            <UserCheck size={16} className="text-amber-700" />
          </div>
          <div>
            <h2 className="font-bold text-[#08382D]">Vérifications tuteurs</h2>
            <p className="text-xs text-amber-700 font-medium">{pendingVerifications.length} tuteurs en attente d'approbation</p>
          </div>
        </div>
        <Link href="/admin/verifications" className="text-xs text-[#0F5A47] font-semibold hover:text-[#C9A84C] transition-colors flex items-center gap-1">
          Voir tout <ChevronRight size={14} />
        </Link>
      </CardHeader>

      <CardContent className="p-4 space-y-3">
        {pendingVerifications.map((tutor) => (
          <div key={tutor.id} className="border border-[#0F5A47]/10 rounded-xl overflow-hidden hover:border-[#C9A84C]/30 transition-all">
            <div className="p-3 flex items-center gap-3">
              <UserAvatar name={tutor.name} size="md" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#08382D] truncate">{tutor.name}</p>
                <p className="text-xs text-[#0F5A47]/60">{tutor.specialties} · {tutor.experience}</p>
              </div>
              <button onClick={() => setProfileId(profileId === tutor.id ? null : tutor.id)} className="px-3 py-1.5 rounded-lg bg-[#DFF3EC] hover:bg-[#0F5A47]/15 text-[#0F5A47] text-xs font-semibold transition-all flex items-center gap-1">
                <Eye size={14} /> Voir profil complet
              </button>
              <button className="p-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-700 transition-all" title="Approuver">
                <CheckCircle size={16} />
              </button>
              <button onClick={() => setRejectId(rejectId === tutor.id ? null : tutor.id)} className="p-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 transition-all" title="Rejeter">
                <XCircle size={16} />
              </button>
            </div>

            {/* Full Profile Modal / Expand */}
            {profileId === tutor.id && (
              <div className="px-4 pb-4 border-t border-[#0F5A47]/5 pt-4 bg-[#F9F7F2]/50">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <UserAvatar name={tutor.name} size="lg" />
                    <div>
                      <p className="text-lg font-bold text-[#08382D]">{tutor.name}</p>
                      <p className="text-sm text-[#0F5A47]/60">{tutor.email}</p>
                    </div>
                  </div>
                  <button onClick={() => setProfileId(null)} className="p-1.5 rounded-lg hover:bg-[#0F5A47]/10 text-[#0F5A47] transition-all">
                    <X size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div className="bg-white rounded-xl p-3 border border-[#0F5A47]/10">
                    <div className="flex items-center gap-2 mb-1.5">
                      <MapPin size={14} className="text-[#C9A84C]" />
                      <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide font-semibold">Pays & Timezone</p>
                    </div>
                    <p className="text-sm text-[#08382D]">{tutor.country} · {tutor.timezone}</p>
                  </div>
                  <div className="bg-white rounded-xl p-3 border border-[#0F5A47]/10">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Languages size={14} className="text-[#C9A84C]" />
                      <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide font-semibold">Langues</p>
                    </div>
                    <p className="text-sm text-[#08382D]">{tutor.languages}</p>
                  </div>
                  <div className="bg-white rounded-xl p-3 border border-[#0F5A47]/10">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Star size={14} className="text-[#C9A84C]" />
                      <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide font-semibold">Spécialités</p>
                    </div>
                    <p className="text-sm text-[#08382D]">{tutor.specialties}</p>
                  </div>
                  <div className="bg-white rounded-xl p-3 border border-[#0F5A47]/10">
                    <div className="flex items-center gap-2 mb-1.5">
                      <DollarSign size={14} className="text-[#C9A84C]" />
                      <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide font-semibold">Tarif demandé</p>
                    </div>
                    <p className="text-sm text-[#08382D] font-bold">{tutor.rate}</p>
                  </div>
                  <div className="bg-white rounded-xl p-3 border border-[#0F5A47]/10">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Clock3 size={14} className="text-[#C9A84C]" />
                      <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide font-semibold">Disponibilités</p>
                    </div>
                    <p className="text-sm text-[#08382D]">{tutor.availability}</p>
                  </div>
                  <div className="bg-white rounded-xl p-3 border border-[#0F5A47]/10">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Briefcase size={14} className="text-[#C9A84C]" />
                      <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide font-semibold">Expérience</p>
                    </div>
                    <p className="text-sm text-[#08382D]">{tutor.experience}</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 border border-[#0F5A47]/10 mb-4">
                  <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide font-semibold mb-1.5">Bio</p>
                  <p className="text-sm text-[#08382D] leading-relaxed">{tutor.bio}</p>
                </div>

                {tutor.hasVideo && (
                  <div className="mb-4 bg-[#08382D] rounded-xl p-4 flex items-center gap-3 text-white cursor-pointer hover:bg-[#0F5A47] transition-colors">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <Play size={20} className="ml-0.5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Visionner la démonstration vidéo</p>
                      <p className="text-xs text-white/60">3 min · Soumise avec la candidature</p>
                    </div>
                  </div>
                )}

                <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 mb-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <StickyNote size={14} className="text-amber-600" />
                    <p className="text-xs text-amber-700 font-semibold">Note interne admin</p>
                  </div>
                  <p className="text-sm text-amber-800">{tutor.adminNote}</p>
                </div>

                <div className="flex gap-2">
                  <Btn variant="success" className="flex-1 py-2.5 text-sm"><CheckCircle size={16} /> Approuver</Btn>
                  <button onClick={() => setRejectId(rejectId === tutor.id ? null : tutor.id)} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-bold text-sm bg-red-500 text-white hover:bg-red-600 transition-all cursor-pointer">
                    <XCircle size={16} /> Rejeter
                  </button>
                </div>

                {rejectId === tutor.id && (
                  <div className="mt-3 p-3 bg-red-50 rounded-xl border border-red-200">
                    <p className="text-xs font-semibold text-red-700 mb-2">Raison du rejet (obligatoire)</p>
                    <textarea
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      placeholder="Indiquez la raison du rejet..."
                      className="w-full px-3 py-2 rounded-lg border border-red-200 text-sm focus:outline-none focus:border-red-400 bg-white resize-none"
                      rows={2}
                    />
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => { setRejectId(null); setRejectReason(""); }} className="flex-1 py-2 rounded-full text-sm font-bold text-red-600 hover:bg-red-100 transition-all cursor-pointer">Annuler</button>
                      <button disabled={!rejectReason.trim()} className="flex-1 py-2 rounded-full text-sm font-bold bg-red-500 text-white hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer">Confirmer le rejet</button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {expandedId === tutor.id && !profileId && (
              <div className="px-3 pb-3 border-t border-[#0F5A47]/5 pt-3 bg-[#F9F7F2]/50">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
                  <div className="bg-white rounded-lg p-2.5 border border-[#0F5A47]/10">
                    <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide">Pays</p>
                    <p className="text-xs text-[#08382D] font-medium">{tutor.country}</p>
                  </div>
                  <div className="bg-white rounded-lg p-2.5 border border-[#0F5A47]/10">
                    <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide">Timezone</p>
                    <p className="text-xs text-[#08382D] font-medium">{tutor.timezone}</p>
                  </div>
                  <div className="bg-white rounded-lg p-2.5 border border-[#0F5A47]/10">
                    <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide">Langues</p>
                    <p className="text-xs text-[#08382D] font-medium">{tutor.languages}</p>
                  </div>
                  <div className="bg-white rounded-lg p-2.5 border border-[#0F5A47]/10">
                    <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide">Spécialités</p>
                    <p className="text-xs text-[#08382D] font-medium">{tutor.specialties}</p>
                  </div>
                  <div className="bg-white rounded-lg p-2.5 border border-[#0F5A47]/10">
                    <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide">Tarif</p>
                    <p className="text-xs text-[#08382D] font-medium">{tutor.rate}</p>
                  </div>
                  <div className="bg-white rounded-lg p-2.5 border border-[#0F5A47]/10">
                    <p className="text-[10px] text-[#0F5A47]/50 uppercase tracking-wide">Expérience</p>
                    <p className="text-xs text-[#08382D] font-medium">{tutor.experience}</p>
                  </div>
                </div>

                {tutor.hasVideo && (
                  <div className="mb-3 bg-[#08382D] rounded-xl p-4 flex items-center gap-3 text-white cursor-pointer hover:bg-[#0F5A47] transition-colors">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <Play size={20} className="ml-0.5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Visionner la démonstration vidéo</p>
                      <p className="text-xs text-white/60">3 min · Soumise avec la candidature</p>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <Btn variant="success" className="flex-1 py-2 text-sm"><CheckCircle size={16} /> Approuver</Btn>
                  <button onClick={() => setRejectId(rejectId === tutor.id ? null : tutor.id)} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full font-bold text-sm bg-red-500 text-white hover:bg-red-600 transition-all cursor-pointer">
                    <XCircle size={16} /> Rejeter
                  </button>
                </div>

                {rejectId === tutor.id && (
                  <div className="mt-3 p-3 bg-red-50 rounded-xl border border-red-200">
                    <p className="text-xs font-semibold text-red-700 mb-2">Raison du rejet (obligatoire)</p>
                    <textarea
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      placeholder="Indiquez la raison du rejet..."
                      className="w-full px-3 py-2 rounded-lg border border-red-200 text-sm focus:outline-none focus:border-red-400 bg-white resize-none"
                      rows={2}
                    />
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => { setRejectId(null); setRejectReason(""); }} className="flex-1 py-2 rounded-full text-sm font-bold text-red-600 hover:bg-red-100 transition-all cursor-pointer">Annuler</button>
                      <button disabled={!rejectReason.trim()} className="flex-1 py-2 rounded-full text-sm font-bold bg-red-500 text-white hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer">Confirmer le rejet</button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function ReservationsSection() {
  const [filter, setFilter] = useState<"tous" | "confirmée" | "terminée" | "annulée" | "litige">("tous");

  const statusBadge = {
    confirmée: <BadgeInline variant="success">Confirmée</BadgeInline>,
    "en attente": <BadgeInline variant="warning">En attente</BadgeInline>,
    terminée: <BadgeInline variant="neutral">Terminée</BadgeInline>,
    annulée: <BadgeInline variant="urgent">Annulée</BadgeInline>,
    litige: <BadgeInline variant="urgent">Litige</BadgeInline>,
  };

  const filtered = useMemo(() => {
    if (filter === "tous") return reservationsData;
    return reservationsData.filter(r => r.status === filter);
  }, [filter]);

  const tabs = [
    { key: "tous" as const, label: "Tous", count: reservationsData.length },
    { key: "confirmée" as const, label: "Confirmés", count: reservationsData.filter(r => r.status === "confirmée").length },
    { key: "terminée" as const, label: "Terminés", count: reservationsData.filter(r => r.status === "terminée").length },
    { key: "annulée" as const, label: "Annulés", count: reservationsData.filter(r => r.status === "annulée").length },
    { key: "litige" as const, label: "Litiges", count: reservationsData.filter(r => r.status === "litige").length },
  ];

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center">
            <Calendar size={16} className="text-sky-700" />
          </div>
          <div>
            <h2 className="font-bold text-[#08382D]">Réservations</h2>
            <p className="text-xs text-[#0F5A47]/60">{reservationsData.length} réservations récentes</p>
          </div>
        </div>
        <Link href="/admin/reservations" className="text-xs text-[#0F5A47] font-semibold hover:text-[#C9A84C] transition-colors flex items-center gap-1">
          Voir tout <ChevronRight size={14} />
        </Link>
      </CardHeader>

      <div className="px-5 border-b border-[#0F5A47]/10 flex gap-1 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 text-sm font-semibold rounded-t-lg border-b-2 transition-all ${filter === tab.key ? "border-[#10B981] text-[#08382D] bg-white" : "border-transparent text-[#0F5A47]/50 hover:text-[#0F5A47]"}`}
          >
            {tab.label} <span className="text-xs opacity-60 ml-0.5">({tab.count})</span>
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#0F5A47]/10 bg-[#F9F7F2]">
              {["Date", "Élève", "Tuteur", "Matière", "Durée", "Prix", "Statut", "Actions"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#0F5A47]/60 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id} className="border-b border-[#0F5A47]/5 hover:bg-[#DFF3EC]/20 transition-colors">
                <td className="px-4 py-3 text-[#0F5A47]/80 whitespace-nowrap">{r.date}<br /><span className="text-xs text-[#0F5A47]/50">{r.time}</span></td>
                <td className="px-4 py-3 font-medium text-[#08382D]">{r.student}</td>
                <td className="px-4 py-3 text-[#0F5A47]/80">{r.tutor}</td>
                <td className="px-4 py-3 text-[#0F5A47]/80">{r.subject}</td>
                <td className="px-4 py-3 text-[#0F5A47]/70">{r.duration}</td>
                <td className="px-4 py-3 font-semibold text-[#08382D]">{r.amount}</td>
                <td className="px-4 py-3">{statusBadge[r.status]}</td>
                <td className="px-4 py-3">
                  <button className="p-1.5 rounded-lg hover:bg-[#0F5A47]/10 text-[#0F5A47] transition-all" title="Voir"><Eye size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-[#0F5A47]/50">Aucune réservation dans cette catégorie.</div>
        )}
      </div>
    </Card>
  );
}

function TransactionsSection() {
  const [activeTab, setActiveTab] = useState<"students" | "tutors">("students");

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
            <CreditCard size={16} className="text-emerald-700" />
          </div>
          <div>
            <h2 className="font-bold text-[#08382D]">Transactions</h2>
            <p className="text-xs text-[#0F5A47]/60">Paiements et virements</p>
          </div>
        </div>
        <button className="p-2 rounded-lg hover:bg-[#0F5A47]/10 text-[#0F5A47] transition-all"><Download size={16} /></button>
      </CardHeader>

      <CardContent className="pb-0">
        {/* Today Summary */}
        <div className="bg-[#ECFDF5] rounded-xl p-4 border border-[#10B981]/20 mb-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUpIcon size={16} className="text-[#059669]" />
            <p className="text-sm font-semibold text-[#059669]">Aujourd'hui</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-2xl font-bold text-[#059669]">$245</p>
              <p className="text-xs text-[#059669]/70">Encaissés</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#D97706]">$61</p>
              <p className="text-xs text-[#D97706]/70">Commissions Irtaqii</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#08382D]">$184</p>
              <p className="text-xs text-[#08382D]/70">Net</p>
            </div>
          </div>
        </div>
      </CardContent>

      <div className="px-5 border-b border-[#0F5A47]/10 flex gap-1">
        {(["students", "tutors"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-all ${activeTab === tab ? "border-[#C9A84C] text-[#08382D]" : "border-transparent text-[#0F5A47]/50 hover:text-[#0F5A47]"}`}
          >
            {tab === "students" ? "Paiements élèves" : "Paiements tuteurs"}
          </button>
        ))}
      </div>

      <div className="p-4">
        {activeTab === "students" ? (
          <div className="space-y-2">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#0F5A47]/10 bg-[#F9F7F2]">
                    {["ID", "Élève", "Type", "Montant", "Date", "Méthode"].map((h) => (
                      <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-[#0F5A47]/60 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {studentPayments.map((t) => (
                    <tr key={t.id} className="border-b border-[#0F5A47]/5 hover:bg-[#DFF3EC]/20 transition-colors">
                      <td className="px-3 py-2.5 font-mono text-xs text-[#0F5A47]/70">{t.id}</td>
                      <td className="px-3 py-2.5 font-medium text-[#08382D]">{t.user}</td>
                      <td className="px-3 py-2.5">
                        {t.type === "payé" && <BadgeInline variant="success">Payé</BadgeInline>}
                        {t.type === "remboursé" && <BadgeInline variant="warning">Remboursé</BadgeInline>}
                        {t.type === "litige" && <BadgeInline variant="urgent">Litige</BadgeInline>}
                      </td>
                      <td className={`px-3 py-2.5 font-semibold ${t.type === "remboursé" ? "text-amber-600" : t.type === "litige" ? "text-red-600" : "text-[#08382D]"}`}>{t.amount}</td>
                      <td className="px-3 py-2.5 text-[#0F5A47]/60">{t.date}</td>
                      <td className="px-3 py-2.5 text-[#0F5A47]/60">{t.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {tutorPayments.map((t) => (
              <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl border border-[#0F5A47]/8 hover:border-[#C9A84C]/30 hover:bg-[#F9F7F2] transition-all">
                <div className="w-9 h-9 rounded-lg bg-sky-100 flex items-center justify-center flex-shrink-0">
                  <DollarSign size={16} className="text-sky-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#08382D] truncate">{t.tutor}</p>
                  <p className="text-xs text-[#0F5A47]/50">{t.id}</p>
                </div>
                <div className="flex items-center gap-2">
                  {t.type === "payé" && <BadgeInline variant="success">Payé</BadgeInline>}
                  {t.type === "en attente" && <BadgeInline variant="warning">En attente</BadgeInline>}
                  {t.type === "bloqué" && <BadgeInline variant="urgent">Bloqué</BadgeInline>}
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-[#08382D]">{t.amount}</p>
                  <p className="text-xs text-[#0F5A47]/50">{t.date}</p>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  {t.type !== "payé" && (
                    <button className="p-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-700 transition-all" title="Payer"><CheckCircle size={14} /></button>
                  )}
                  {t.type !== "bloqué" && (
                    <button className="p-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 transition-all" title="Bloquer"><Lock size={14} /></button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

function DisputesSection() {
  const priorityBadge = {
    Haute: <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-red-600 text-white animate-pulse"><AlertTriangle size={12} /> HAUTE</span>,
    Moyenne: <BadgeInline variant="warning">Moyenne</BadgeInline>,
    Basse: <BadgeInline variant="info">Basse</BadgeInline>,
  };

  const sortedDisputes = [...disputesData].sort((a, b) => {
    const order = { Haute: 0, Moyenne: 1, Basse: 2 };
    return order[a.priority] - order[b.priority];
  });

  return (
    <Card className="border-red-200">
      <CardHeader className="bg-red-50/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
            <AlertTriangle size={16} className="text-red-600" />
          </div>
          <div>
            <h2 className="font-bold text-[#08382D]">Litiges actifs</h2>
            <p className="text-xs text-red-600 font-medium">{disputesData.length} litige(s) nécessitent votre attention</p>
          </div>
        </div>
        <Link href="/admin/disputes" className="text-xs text-red-600 font-semibold hover:text-red-700 transition-colors flex items-center gap-1">Gérer <ChevronRight size={14} /></Link>
      </CardHeader>

      <CardContent className="p-4 space-y-3">
        {sortedDisputes.map((d) => (
          <div key={d.id} className={`p-4 rounded-xl transition-all ${d.priority === "Haute" ? "border-2 border-red-600 bg-red-50/60 shadow-md" : "border border-red-200 bg-red-50/30 hover:border-red-300"}`}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">{priorityBadge[d.priority]}<span className="font-mono text-xs text-red-600 font-semibold">{d.id}</span></div>
              <span className="text-xs text-[#0F5A47]/50">{d.opened}</span>
            </div>
            <p className="text-sm font-semibold text-[#08382D] mb-1">{d.title}</p>
            <div className="flex items-center gap-2 text-xs text-[#0F5A47]/70 mb-3"><span>{d.student}</span><span>vs</span><span>{d.tutor}</span><span className="font-semibold text-[#08382D]">{d.amount}</span></div>
            <div className="flex gap-2">
              <button className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-white text-xs font-bold transition-all ${d.priority === "Haute" ? "bg-red-600 hover:bg-red-700 shadow-lg" : "bg-red-500 hover:bg-red-600"}`}>
                <CheckCheck size={14} /> Résoudre
              </button>
              <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all"><DollarSign size={14} /> Rembourser</button>
              <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#08382D] hover:bg-[#0F5A47] text-white text-xs font-bold transition-all"><Lock size={14} /> Bloquer payout</button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function RecentUsersSection() {
  const statusDot = { actif: "bg-emerald-400", "en attente": "bg-amber-400", suspendu: "bg-red-400" };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center"><Users size={16} className="text-violet-700" /></div>
          <div>
            <h2 className="font-bold text-[#08382D]">Utilisateurs récents</h2>
            <p className="text-xs text-[#0F5A47]/60">{recentUsersData.length} derniers inscrits</p>
          </div>
        </div>
        <Link href="/admin/users" className="text-xs text-[#0F5A47] font-semibold hover:text-[#C9A84C] transition-colors flex items-center gap-1">Voir tout <ChevronRight size={14} /></Link>
      </CardHeader>

      <CardContent className="p-4 space-y-2">
        {recentUsersData.map((u, i) => (
          <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F9F7F2] transition-all border border-transparent hover:border-[#0F5A47]/8">
            <UserAvatar name={u.name} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#08382D] truncate">{u.name}</p>
              <div className="flex items-center gap-2">
                <BadgeInline variant={u.role === "Élève" ? "info" : "success"}>{u.role}</BadgeInline>
                <span className="text-xs text-[#0F5A47]/40">{u.country}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className={`w-2 h-2 rounded-full ${statusDot[u.status as keyof typeof statusDot]}`} title={u.status} />
              <button className="p-1.5 rounded-lg hover:bg-[#0F5A47]/10 text-[#0F5A47] transition-all" title="Voir"><Eye size={14} /></button>
              <button className="p-1.5 rounded-lg hover:bg-red-100 text-red-500 transition-all" title="Suspendre"><Ban size={14} /></button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function AlertsSection() {
  const alertIcon = { urgent: <AlertTriangle size={16} className="text-red-600" />, warning: <AlertTriangle size={16} className="text-amber-600" />, info: <FileText size={16} className="text-sky-600" /> };
  const alertBg = { urgent: "bg-red-50 border-red-200", warning: "bg-amber-50 border-amber-200", info: "bg-sky-50 border-sky-200" };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center"><Bell size={16} className="text-rose-700" /></div>
          <div>
            <h2 className="font-bold text-[#08382D]">Alertes système</h2>
            <p className="text-xs text-[#0F5A47]/60">{alertsData.filter(a => a.type !== "info").length} nécessitent une action</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 space-y-3">
        {alertsData.map((alert) => (
          <div key={alert.id} className={`p-3.5 rounded-xl border ${alertBg[alert.type]} transition-all`}>
            <div className="flex items-start gap-2.5">
              <div className="mt-0.5 flex-shrink-0">{alertIcon[alert.type]}</div>
              <div className="flex-1">
                <p className={`text-sm font-medium ${alert.type === "urgent" ? "text-red-800" : alert.type === "warning" ? "text-amber-800" : "text-sky-800"}`}>{alert.message}</p>
                <button className={`mt-2 text-xs font-semibold transition-colors ${alert.type === "urgent" ? "text-red-600 hover:text-red-800" : alert.type === "warning" ? "text-amber-600 hover:text-amber-800" : "text-sky-600 hover:text-sky-800"}`}>{alert.action} →</button>
              </div>
            </div>
          </div>
        ))}

        <div className="pt-3 border-t border-[#0F5A47]/10">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#0F5A47]/60">Dernière sauvegarde</span>
              <span className="text-[#08382D] font-medium">il y a 12 min</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#0F5A47]/60">Système opérationnel</span>
              <span className="text-emerald-600 font-bold">99.98%</span>
            </div>
            <button className="text-xs font-semibold text-[#0F5A47] hover:text-[#C9A84C] transition-colors flex items-center gap-1 mt-1">
              Détails <ChevronRight size={12} />
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AdminDashboard() {
  return (
    <div className="space-y-6 pb-8">
      <StatsSection />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <VerificationsSection />
          <ReservationsSection />
          <TransactionsSection />
        </div>
        <div className="space-y-6">
          <DisputesSection />
          <RecentUsersSection />
          <AlertsSection />
        </div>
      </div>
    </div>
  );
}