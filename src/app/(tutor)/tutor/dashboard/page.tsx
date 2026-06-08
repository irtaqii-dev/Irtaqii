// src/app/(tutor)/dashboard/page.tsx
"use client";

import { useState } from "react";
import {
  DollarSign,
  Calendar,
  Clock,
  Star,
  Video,
  RotateCcw,
  X,
  Check,
  X as XIcon,
  ChevronRight,
  TrendingUp,
  Users,
  AlertTriangle,
  Edit3,
  CheckCircle,
  Wallet,
  Sun,
  FileText,
  MapPin,
  BadgeCheck,
  Award,
  Search,
  MessageCircle,
  Mail,
  Globe,
  Baby,
  User,
  BookOpen,
  Shield,
  Heart,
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

function CardHeader({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`px-6 py-5 border-b border-[#D1E7DE] flex items-center justify-between ${className}`}>{children}</div>;
}

function CardContent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}

function BadgeInline({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>{children}</span>;
}

function StudentAvatar({ seed, className = "" }: { seed: string; className?: string }) {
  const gradients: Record<string, string> = { youssef: "from-[#0F5A47] to-[#1a7a62]", sarah: "from-[#C9A84C] to-[#E8D5A3]", omar: "from-[#08382D] to-[#145A47]", sami: "from-[#0F5A47] to-[#C9A84C]", leila: "from-[#C9A84C] to-[#E8D5A3]" };
  return <div className={`rounded-full bg-gradient-to-br ${gradients[seed] || gradients.youssef} border-2 border-[#C9A84C] flex items-center justify-center text-white font-bold flex-shrink-0 overflow-hidden ${className}`}><div className="w-full h-full opacity-30 bg-[url('data:image/svg+xml,%3Csvg width=\\'20\\' height=\\'20\\' viewBox=\\'0 0 20 20\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'0.2\\'%3E%3Ccircle cx=\\'3\\' cy=\\'3\\' r=\\'1\\'/%3E%3Ccircle cx=\\'13\\' cy=\\'13\\' r=\\'1\\'/%3E%3C/g%3E%3C/svg%3E')]" /></div>;
}

/* ============================================================
   SECTION 1 — STATS
   ============================================================ */
function StatsSection() {
  const stats = [
    { label: "Cette semaine", value: "$245", sub: "12 cours", icon: DollarSign, color: "#0F5A47" },
    { label: "Ce mois", value: "$980", sub: "48 cours", icon: Calendar, color: "#0F5A47" },
    { label: "Disponibilite restante", value: "3 creneaux", sub: "aujourd'hui", icon: Clock, color: "#10B981" },
    { label: "Note moyenne", value: "4.9/5", sub: "*****", icon: Star, color: "#C9A84C" },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
      {stats.map((s) => (
        <Card key={s.label} className="card-lift">
          <CardContent className="p-5 sm:p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#DFF3EC] flex items-center justify-center" style={{ color: s.color }}><s.icon className="w-5 h-5" /></div>
              <span className="text-xs text-[#5A7A6F] font-medium uppercase tracking-wider">{s.label}</span>
            </div>
            <p className="text-[28px] font-bold text-[#1A1A1A] leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>{s.value}</p>
            <p className="text-sm mt-1" style={{ color: s.color }}>{s.sub}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

/* ============================================================
   SECTION 2 — PROCHAIN COURS
   ============================================================ */
function NextLessonSection() {
  return (
    <div className="relative bg-gradient-to-br from-[#E8F5F0] to-[#DFF3EC] rounded-2xl border-2 border-[#C9A84C] shadow-lg shadow-[#C9A84C]/15 overflow-hidden mb-6">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
        <BadgeInline className="bg-[#C9A84C]/20 text-[#8B6F1E] font-bold text-sm px-3 py-1.5"><Clock className="w-4 h-4 mr-1" /> Dans 1h30</BadgeInline>
      </div>
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6"><BadgeInline className="bg-[#0F5A47] text-white font-semibold">PROCHAIN COURS</BadgeInline></div>
        <div className="flex flex-col sm:flex-row items-start gap-5 sm:gap-8">
          <StudentAvatar seed="youssef" className="w-16 h-16 sm:w-20 sm:h-20 text-xl" />
          <div className="flex-1">
            <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>Youssef A.</h2>
            <div className="flex flex-wrap items-center gap-4 text-sm text-[#5A7A6F] mb-3"><span>12 ans</span><span>Debutant</span><BadgeInline className="bg-[#DFF3EC] text-[#0F5A47]">Francais</BadgeInline><BadgeInline className="bg-[#DFF3EC] text-[#0F5A47]">Tajwid</BadgeInline></div>
            <p className="text-[#1A1A1A] font-medium mb-1">Sourate Al-Fatiha</p>
            <p className="text-[#5A7A6F] text-sm mb-6">Mercredi 10 Juin, 14:00 (30 min)</p>
            <div className="flex flex-wrap gap-3 mb-4">
              <Btn className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl text-sm flex items-center gap-2"><Video className="w-4 h-4" /> Demarrer le cours</Btn>
              <Btn variant="outline" className="border-[#D1E7DE] text-[#5A7A6F] hover:bg-white px-5 py-3 rounded-xl text-sm flex items-center gap-2"><RotateCcw className="w-4 h-4" /> Reporter</Btn>
              <Btn variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 px-5 py-3 rounded-xl text-sm flex items-center gap-2"><X className="w-4 h-4" /> Annuler</Btn>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#5A7A6F]"><Video className="w-3.5 h-3.5" /><span>Google Meet : meet.google.com/irtaqii-youssef-a</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SECTION 3 — DEMANDES EN ATTENTE (avec Voir profil)
   ============================================================ */
function PendingRequestsSection() {
  const [expandedProfile, setExpandedProfile] = useState<string | null>(null);
  const requests = [
    { id: "sami", name: "Sami K.", day: "Ven", time: "16:00", subject: "Tajwid", duration: "30min", propose: true, age: 10, level: "Debutant", goal: "Apprendre a lire", lang: "Francais", tz: "GMT+1", notes: "Premiere fois avec ce professeur" },
    { id: "leila", name: "Leila M.", day: "Dim", time: "10:00", subject: "Hifdh", duration: "60min", propose: false, age: 14, level: "Intermediaire", goal: "Memoriser Juz 15", lang: "Arabe / Francais", tz: "GMT+0", notes: "A deja suivi 3 cours de Tajwid" },
  ];
  return (
    <div className="relative bg-[#FEF3C7] rounded-2xl border-2 border-[#F59E0B] overflow-hidden mb-6">
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-5"><BadgeInline className="bg-[#F59E0B] text-white font-semibold flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> NOUVELLES DEMANDES (2)</BadgeInline></div>
        <div className="space-y-4">
          {requests.map((r) => (
            <div key={r.id}>
              <div className="bg-white/60 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-5">
                <div className="flex-1"><p className="font-semibold text-[#1A1A1A] text-sm">{r.name} — {r.day} {r.time} — {r.subject} ({r.duration})</p></div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => setExpandedProfile(expandedProfile === r.id ? null : r.id)} className="text-[#0F5A47] text-xs font-medium hover:text-[#C9A84C] transition-colors flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D1E7DE] hover:bg-white"><Search className="w-3.5 h-3.5" /> {expandedProfile === r.id ? "Fermer" : "Voir profil"}</button>
                  <Btn className="bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs px-3 py-1.5 flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Accepter</Btn>
                  <Btn variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 rounded-lg text-xs px-3 py-1.5 flex items-center gap-1"><XIcon className="w-3.5 h-3.5" /> Refuser</Btn>
                  {r.propose && <Btn variant="outline" className="border-[#D1E7DE] text-[#5A7A6F] hover:bg-white rounded-lg text-xs px-3 py-1.5 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Proposer autre</Btn>}
                </div>
              </div>
              {expandedProfile === r.id && (
                <div className="bg-white rounded-xl p-5 mt-2 border border-[#D1E7DE] animate-fade-in-up">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                    <div><p className="text-[#5A7A6F] text-xs mb-1">Age</p><p className="font-medium text-[#1A1A1A]">{r.age} ans</p></div>
                    <div><p className="text-[#5A7A6F] text-xs mb-1">Niveau</p><p className="font-medium text-[#1A1A1A]">{r.level}</p></div>
                    <div><p className="text-[#5A7A6F] text-xs mb-1">Objectif</p><p className="font-medium text-[#1A1A1A]">{r.goal}</p></div>
                    <div><p className="text-[#5A7A6F] text-xs mb-1">Langue</p><p className="font-medium text-[#1A1A1A]">{r.lang}</p></div>
                    <div><p className="text-[#5A7A6F] text-xs mb-1">Timezone</p><p className="font-medium text-[#1A1A1A]">{r.tz}</p></div>
                    <div><p className="text-[#5A7A6F] text-xs mb-1">Historique</p><p className="font-medium text-[#1A1A1A]">{r.notes}</p></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SECTION 4 — MES ELEVES ACTIFS (responsive)
   ============================================================ */
function StudentsSection() {
  const [view, setView] = useState<"table" | "cards">("table");
  const students = [
    { seed: "youssef", name: "Youssef A.", age: 12, level: "Debutant", subject: "Tajwid", presence: 100, progress: 40, isHifdh: false, last: "08/06", next: "10/06" },
    { seed: "sarah", name: "Sarah M.", age: 9, level: "Intermediaire", subject: "Hifdh", presence: 85, progress: 6, isHifdh: true, last: "05/06", next: "12/06" },
    { seed: "omar", name: "Omar K.", age: 15, level: "Avance", subject: "Sirah", presence: 60, progress: 80, isHifdh: false, last: "01/06", next: "15/06" },
  ];
  function PresenceBadge({ value }: { value: number }) {
    if (value >= 90) return <BadgeInline className="bg-green-100 text-green-700">{value}%</BadgeInline>;
    if (value >= 70) return <BadgeInline className="bg-orange-100 text-orange-700">{value}%</BadgeInline>;
    return <BadgeInline className="bg-red-100 text-red-700">{value}%</BadgeInline>;
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-bold text-[#1A1A1A] flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif' }}><Users className="w-5 h-5 text-[#0F5A47]" /> Mes eleves actifs</h3>
          <div className="flex gap-1 ml-auto">
            <button onClick={() => setView("table")} className={`text-xs px-3 py-1 rounded-lg ${view === "table" ? "bg-[#0F5A47] text-white" : "text-[#5A7A6F] hover:bg-[#F9F7F2]"}`}>Liste</button>
            <button onClick={() => setView("cards")} className={`text-xs px-3 py-1 rounded-lg ${view === "cards" ? "bg-[#0F5A47] text-white" : "text-[#5A7A6F] hover:bg-[#F9F7F2]"}`}>Cartes</button>
          </div>
        </div>
      </CardHeader>

      {view === "table" ? (
        <div className="p-0 overflow-x-auto">
          <table className="w-full text-sm min-w-[540px]">
            <thead><tr className="bg-[#F9F7F2] text-[#5A7A6F] text-left"><th className="px-4 sm:px-6 py-3 font-medium">Eleve</th><th className="px-4 sm:px-6 py-3 font-medium">Age</th><th className="px-4 sm:px-6 py-3 font-medium">Niveau</th><th className="px-4 sm:px-6 py-3 font-medium">Matiere</th><th className="px-4 sm:px-6 py-3 font-medium">Presence</th><th className="px-4 sm:px-6 py-3 font-medium">Progres</th><th className="px-4 sm:px-6 py-3 font-medium">Actions</th></tr></thead>
            <tbody>{students.map((s, i) => <tr key={i} className="border-t border-[#D1E7DE]"><td className="px-4 sm:px-6 py-4"><div className="flex items-center gap-3"><StudentAvatar seed={s.seed} className="w-9 h-9 text-xs" /><span className="font-medium text-[#1A1A1A] text-sm">{s.name}</span></div></td><td className="px-4 sm:px-6 py-4 text-[#5A7A6F]">{s.age} ans</td><td className="px-4 sm:px-6 py-4 text-[#5A7A6F] text-sm">{s.level}</td><td className="px-4 sm:px-6 py-4"><BadgeInline className="bg-[#DFF3EC] text-[#0F5A47]">{s.subject}</BadgeInline></td><td className="px-4 sm:px-6 py-4"><PresenceBadge value={s.presence} /></td><td className="px-4 sm:px-6 py-4">{s.isHifdh ? <span className="text-[#C9A84C] font-bold text-sm">{s.progress} / 30 Juz</span> : <div className="flex items-center gap-2"><div className="w-12 sm:w-16 h-1.5 bg-[#F9F7F2] rounded-full overflow-hidden"><div className="h-full bg-[#0F5A47] rounded-full" style={{ width: `${s.progress}%` }} /></div><span className="text-xs text-[#5A7A6F]">{s.progress}%</span></div>}</td><td className="px-4 sm:px-6 py-4"><button className="text-[#0F5A47] text-xs font-medium hover:text-[#C9A84C]"><MessageCircle className="w-4 h-4" /></button></td></tr>)}</tbody>
          </table>
        </div>
      ) : (
        <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {students.map((s) => (
            <div key={s.name} className="bg-[#F9F7F2] rounded-xl p-4 border border-[#D1E7DE]">
              <div className="flex items-center gap-3 mb-3"><StudentAvatar seed={s.seed} className="w-12 h-12 text-sm" /><div><p className="font-bold text-[#1A1A1A] text-sm">{s.name}</p><p className="text-[#5A7A6F] text-xs">{s.age} ans · {s.level}</p></div></div>
              <div className="flex flex-wrap gap-2 mb-3"><BadgeInline className="bg-[#DFF3EC] text-[#0F5A47]">{s.subject}</BadgeInline><PresenceBadge value={s.presence} /></div>
              <div className="mb-3">{s.isHifdh ? <div className="flex items-center gap-2 text-sm text-[#C9A84C] font-bold">{s.progress} / 30 Juz<div className="flex flex-wrap gap-0.5">{Array.from({ length: 10 }).map((_, i) => <div key={i} className={`h-1.5 w-1.5 rounded-full ${i < Math.ceil(s.progress / 3) ? "bg-[#C9A84C]" : "bg-[#D1E7DE]"}`} />)}</div></div> : <div className="flex items-center gap-2"><div className="w-full h-2 bg-white rounded-full overflow-hidden"><div className="h-full bg-[#0F5A47] rounded-full" style={{ width: `${s.progress}%` }} /></div><span className="text-xs text-[#5A7A6F]">{s.progress}%</span></div>}</div>
              <div className="flex items-center justify-between text-xs text-[#5A7A6F]"><span>Dernier : {s.last}</span><span>Prochain : {s.next}</span></div>
            </div>
          ))}
        </div>
      )}
      <div className="p-4 border-t border-[#D1E7DE]"><button className="text-[#0F5A47] text-sm font-medium hover:text-[#C9A84C] transition-colors flex items-center gap-1">Voir tous mes eleves <ChevronRight className="w-4 h-4" /></button></div>
    </Card>
  );
}

/* ============================================================
   SECTION 5 — MES REVENUS (brut/commission/net)
   ============================================================ */
function EarningsSection() {
  const weeks = [{ label: "S1", value: 180 }, { label: "S2", value: 245 }, { label: "S3", value: 210 }, { label: "S4", value: 100 }];
  const maxVal = Math.max(...weeks.map(w => w.value));
  return (
    <Card className="mb-6 border-2 border-[#C9A84C]/30">
      <CardHeader><h3 className="text-lg font-bold text-[#1A1A1A] flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif' }}><Wallet className="w-5 h-5 text-[#C9A84C]" /> Mes revenus ce mois</h3></CardHeader>
      <CardContent className="p-5 sm:p-6">
        <div className="space-y-2 mb-2">
          <div className="flex items-center justify-between text-sm"><span className="text-[#5A7A6F]">Revenu brut</span><span className="font-medium text-[#1A1A1A]">$980.00</span></div>
          <div className="flex items-center justify-between text-sm"><span className="text-[#5A7A6F]">Commission Irtaqii (25%)</span><span className="font-medium text-red-500">-$245.00</span></div>
          <div className="border-t border-[#D1E7DE] my-3" />
        </div>
        <p className="text-[32px] font-bold text-[#0F5A47] leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>NET disponible : $735.00</p>
        <p className="text-orange-500 text-sm font-medium mt-3">En attente de validation : $120</p>
        <p className="text-[#5A7A6F] text-sm mt-1">Dernier paiement recu : 05/06</p>

        <div className="mt-6 flex items-end gap-4 h-32">
          {weeks.map((w) => <div key={w.label} className="flex-1 flex flex-col items-center gap-2"><span className="text-xs text-[#5A7A6F]">${w.value}</span><div className="w-full bg-[#F9F7F2] rounded-t-lg overflow-hidden"><div className="w-full bg-[#0F5A47] rounded-t-lg transition-all duration-500" style={{ height: `${(w.value / maxVal) * 80}px` }} /></div><span className="text-xs text-[#5A7A6F]">{w.label}</span></div>)}
        </div>

        <Btn className="mt-6 w-full py-3 rounded-xl text-sm">Demander mon paiement</Btn>
      </CardContent>
    </Card>
  );
}

/* ============================================================
   SECTION 6 — MON CALENDRIER (avec nombre de cours)
   ============================================================ */
function MiniCalendarSection() {
  const days = [
    { label: "Lun", num: 9, count: 0 },
    { label: "Mar", num: 10, count: 2, isToday: true },
    { label: "Mer", num: 11, count: 1 },
    { label: "Jeu", num: 12, count: 0 },
    { label: "Ven", num: 13, count: 3 },
    { label: "Sam", num: 14, count: 1 },
    { label: "Dim", num: 15, count: 0 },
  ];
  return (
    <Card className="mb-6">
      <CardHeader><h3 className="text-lg font-bold text-[#1A1A1A] flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif' }}><Sun className="w-5 h-5 text-[#C9A84C]" /> Mon calendrier</h3></CardHeader>
      <CardContent className="p-5 sm:p-6">
        <div className="grid grid-cols-7 gap-2 text-center">
          {days.map((d) => (
            <button key={d.label} className="flex flex-col items-center gap-1 py-3 rounded-xl transition-all hover:bg-[#F9F7F2] relative">
              <span className="text-xs text-[#5A7A6F]">{d.label}</span>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${d.isToday ? "bg-[#C9A84C] text-white" : "text-[#1A1A1A]"}`}>{d.num}</span>
              {d.count > 0 && <BadgeInline className="bg-[#0F5A47] text-white text-[10px] px-1.5 py-0 mt-0.5">{d.count}</BadgeInline>}
              {d.count === 0 && <span className="h-4" />}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/* ============================================================
   SECTION 7 — NOTES RAPIDES + Envoyer a l'eleve
   ============================================================ */
function QuickNotesSection() {
  const [validated, setValidated] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <Card className="mb-6">
      <CardHeader><h3 className="text-lg font-bold text-[#1A1A1A] flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif' }}><Edit3 className="w-5 h-5 text-[#0F5A47]" /> Notes du dernier cours</h3></CardHeader>
      <CardContent className="p-5 sm:p-6">
        <div className="flex items-center gap-3 mb-4"><StudentAvatar seed="youssef" className="w-10 h-10 text-xs" /><div><p className="font-semibold text-[#1A1A1A] text-sm">Youssef A. — 08/06 — Tajwid</p></div></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5 text-sm">
          <div><p className="text-[#5A7A6F] text-xs mb-1">Sourate</p><p className="text-[#1A1A1A] font-medium">Al-Fatiha</p></div>
          <div><p className="text-[#5A7A6F] text-xs mb-1">Regles travaillees</p><p className="text-[#1A1A1A] font-medium">Madd, Ghunnah</p></div>
          <div><p className="text-[#5A7A6F] text-xs mb-1">Erreurs recurrentes</p><p className="text-red-600 font-medium">Madd Munfasil</p></div>
          <div><p className="text-[#5A7A6F] text-xs mb-1">Devoir</p><p className="text-[#1A1A1A] font-medium">Pratiquer versets 1-7</p></div>
        </div>
        <div className="flex items-center gap-2 mb-6">
          <BadgeInline className="bg-[#DFF3EC] text-[#0F5A47]">En progres</BadgeInline>
          <button className="text-[#0F5A47] text-xs font-medium hover:text-[#C9A84C] transition-colors flex items-center gap-1"><Edit3 className="w-3 h-3" /> Modifier les notes</button>
        </div>

        {!sent && (
          <div className="mb-5 p-4 bg-[#DFF3EC]/30 rounded-xl border border-[#D1E7DE]">
            <p className="text-sm text-[#5A7A6F] mb-3">Envoyez la note a l'eleve et au parent pour qu'ils puissent suivre la progression.</p>
            <Btn className="px-6 py-2.5 text-sm flex items-center gap-2" onClick={() => setSent(true)}><CheckCircle className="w-4 h-4" /> Envoyer la note a l'eleve/parent</Btn>
            <p className="text-xs text-[#5A7A6F] mt-2">Une fois envoyee, la note sera visible dans le dashboard de l'eleve et du parent.</p>
          </div>
        )}
        {sent && <div className="flex items-center gap-2 mb-5 p-4 bg-green-50 rounded-xl border border-green-200"><CheckCircle className="w-5 h-5 text-green-600" /><p className="text-green-600 font-medium text-sm">Note envoyee a l'eleve et au parent</p></div>}

        <div className="border-t border-[#D1E7DE] pt-5">
          {!validated ? (
            <>
              <div className="flex items-start gap-3 mb-4"><AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" /><p className="text-sm text-[#5A7A6F]">Ce cours n'est pas encore valide. Validez-le pour que l'eleve soit debite et que vos revenus soient mis a jour.</p></div>
              <Btn className="bg-[#0F5A47] hover:bg-[#08382D] text-white px-6 py-3 rounded-xl text-sm flex items-center gap-2" onClick={() => setValidated(true)}><CheckCircle className="w-5 h-5" /> Marquer le cours comme termine</Btn>
            </>
          ) : (
            <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-green-600" /><p className="text-green-600 font-medium text-sm">Cours valide — revenus mis a jour</p></div>
          )}
          <div className="mt-4 space-y-1 text-xs text-[#5A7A6F]"><p>Une fois valide :</p><ul className="list-disc list-inside space-y-0.5 ml-1"><li>L'eleve sera debite</li><li>Vos revenus seront mis a jour</li><li>L'eleve pourra vous evaluer</li></ul></div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ============================================================
   MAIN DASHBOARD PAGE
   ============================================================ */
export default function TutorDashboardPage() {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <StatsSection />
        <NextLessonSection />
        <PendingRequestsSection />
        <StudentsSection />
        <QuickNotesSection />
      </div>
      <div className="space-y-6">
        <EarningsSection />
        <MiniCalendarSection />
      </div>
    </div>
  );
}