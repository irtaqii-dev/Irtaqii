"use client";

import { useState } from "react";
import {
  Clock,
  Calendar,
  MessageCircle,
  Video,
  BookOpen,
  Star,
  MapPin,
  Clock3,
  ChevronRight,
  TrendingUp,
  Wallet,
  CreditCard,
  Sparkles,
  GraduationCap,
  CheckCircle,
  PlayCircle,
} from "lucide-react";

/* ═════════════════ INLINE COMPONENTS ═════════════════ */

function Btn({
  children,
  className = "",
  onClick,
  variant = "default",
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "default" | "outline" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center rounded-full font-bold transition-all cursor-pointer gap-2";
  const styles =
    variant === "outline"
      ? "border-2 border-[#C9A84C] text-[#C9A84C] bg-transparent hover:bg-[#C9A84C]/10"
      : variant === "ghost"
        ? "bg-transparent text-[#0F5A47] hover:bg-[#0F5A47]/10 border-0"
        : "gold-btn text-[#08382D] border-0";
  return (
    <button onClick={onClick} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white rounded-2xl border border-[#0F5A47]/10 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

function CardContent({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}

function BadgeInline({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "info";
}) {
  const map = {
    default: "bg-[#DFF3EC] text-[#0F5A47]",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    info: "bg-sky-100 text-sky-700",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${map[variant]}`}
    >
      {children}
    </span>
  );
}

function TutorAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0F5A47] to-[#C9A84C] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
      {initials}
    </div>
  );
}

function HifdhProgress({
  completed,
  total,
}: {
  completed: number;
  total: number;
}) {
  const segments = Array.from({ length: total }, (_, i) => i < completed);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[#08382D]">
          Hifdh (Mémorisation)
        </span>
        <BadgeInline>
          {completed}/{total} Juz
        </BadgeInline>
      </div>
      <div className="flex gap-1 flex-wrap">
        {segments.map((filled, i) => (
          <div
            key={i}
            className={`w-6 h-6 rounded-md text-[10px] font-bold flex items-center justify-center transition-all ${filled ? "bg-[#0F5A47] text-white" : "bg-[#DFF3EC] text-[#0F5A47]/40"}`}
          >
            {i + 1}
          </div>
        ))}
      </div>
      <p className="text-xs text-[#0F5A47]/60">
        {completed} Juz mémorisés sur {total}
      </p>
    </div>
  );
}

/* ═════════════════ MOCK DATA ═════════════════ */

const nextLesson = {
  subject: "Tajweed — Règles de la Madd",
  tutor: "Mohamed Al-Farsi",
  date: "Aujourd'hui",
  time: "14:00 - 14:45",
  duration: "45 min",
  status: "confirmée",
};

const upcomingLessons = [
  {
    id: 1,
    subject: "Hifdh — Sourate Al-Kahf",
    tutor: "Aisha Benali",
    date: "Demain",
    time: "10:00",
    duration: "30 min",
  },
  {
    id: 2,
    subject: "Quran Reading — Nazra",
    tutor: "Omar Khalil",
    date: "Mercredi",
    time: "16:00",
    duration: "60 min",
  },
  {
    id: 3,
    subject: "Tajweed — Ghunna",
    tutor: "Mohamed Al-Farsi",
    date: "Jeudi",
    time: "14:00",
    duration: "45 min",
  },
];

const myTutors = [
  {
    name: "Mohamed Al-Farsi",
    subject: "Tajweed",
    rating: 4.9,
    lessons: 12,
    country: "Égypte",
  },
  {
    name: "Aisha Benali",
    subject: "Hifdh",
    rating: 4.8,
    lessons: 8,
    country: "Maroc",
  },
  {
    name: "Omar Khalil",
    subject: "Quran Reading",
    rating: 4.7,
    lessons: 5,
    country: "Jordanie",
  },
];

const historyLessons = [
  {
    id: "L-1024",
    subject: "Tajweed — Règles de la Madd",
    tutor: "Mohamed Al-Farsi",
    date: "2 Juin 2026",
    duration: "45 min",
    status: "Terminé",
  },
  {
    id: "L-1023",
    subject: "Hifdh — Sourate Al-Kahf v1-10",
    tutor: "Aisha Benali",
    date: "30 Mai 2026",
    duration: "30 min",
    status: "Terminé",
  },
  {
    id: "L-1022",
    subject: "Quran Reading — Nazra",
    tutor: "Omar Khalil",
    date: "28 Mai 2026",
    duration: "60 min",
    status: "Absent",
  },
];

/* ═════════════════ SECTIONS ═════════════════ */

function NextLessonSection() {
  return (
    <Card className="overflow-hidden border-[#C9A84C]/40 shadow-md bg-gradient-to-br from-emerald-50 to-white">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <BadgeInline variant="success">Prochain cours</BadgeInline>
          <span className="text-xs text-[#0F5A47]/60">{nextLesson.date}</span>
        </div>

        <h2 className="text-xl font-bold text-[#08382D] mb-1 font-[family-name:var(--font-playfair)]">
          {nextLesson.subject}
        </h2>
        <p className="text-sm text-[#0F5A47]/70 mb-4 flex items-center gap-2">
          <span>👤</span> avec {nextLesson.tutor}
        </p>

        <div className="flex items-center gap-6 mb-5 text-sm text-[#0F5A47]/80">
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-[#C9A84C]" />
            {nextLesson.time}
          </div>
          <div className="flex items-center gap-1.5">
            <Clock3 size={14} className="text-[#C9A84C]" />
            {nextLesson.duration}
          </div>
          <div className="flex items-center gap-1.5">
            <Video size={14} className="text-[#C9A84C]" />
            En ligne
          </div>
        </div>

        <div className="flex gap-3">
          <Btn className="text-sm px-5 py-2.5">
            <Video size={16} /> Rejoindre le cours
          </Btn>
          <Btn variant="outline" className="text-sm px-5 py-2.5">
            <MessageCircle size={16} />
            <span className="hidden sm:inline">Continuer la conversation</span>
            <span className="sm:hidden">Message</span>
          </Btn>
        </div>
      </CardContent>
    </Card>
  );
}

function UpcomingListSection() {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#08382D]">
            Cours à venir
          </h2>
          <button className="text-xs text-[#0F5A47] font-semibold hover:text-[#C9A84C] transition-colors flex items-center gap-1">
            Voir tout <ChevronRight size={14} />
          </button>
        </div>

        <div className="space-y-3">
          {upcomingLessons.map((lesson) => (
            <div
              key={lesson.id}
              className="flex items-center gap-4 p-3 rounded-xl bg-[#F9F7F2] hover:bg-[#DFF3EC]/30 transition-all border border-[#0F5A47]/5"
            >
              <div className="w-12 h-12 rounded-xl bg-[#DFF3EC] flex items-center justify-center flex-shrink-0">
                <Calendar size={20} className="text-[#0F5A47]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#08382D] truncate">
                  {lesson.subject}
                </p>
                <p className="text-xs text-[#0F5A47]/60">
                  {lesson.tutor} · {lesson.duration}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-medium text-[#08382D]">
                  {lesson.date}
                </p>
                <p className="text-xs text-[#0F5A47]/60">{lesson.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function MyTutorsSection() {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#08382D]">Mes tuteurs</h2>
          <button className="text-xs text-[#0F5A47] font-semibold hover:text-[#C9A84C] transition-colors flex items-center gap-1">
            Voir tout <ChevronRight size={14} />
          </button>
        </div>

        <div className="space-y-3">
          {myTutors.map((tutor, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 rounded-xl border border-[#0F5A47]/8 hover:border-[#C9A84C]/30 hover:bg-[#F9F7F2] transition-all"
            >
              <TutorAvatar name={tutor.name} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#08382D] truncate">
                  {tutor.name}
                </p>
                <p className="text-xs text-[#0F5A47]/60">
                  {tutor.subject} · {tutor.country}
                </p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <Star
                  size={12}
                  className="text-[#C9A84C] fill-[#C9A84C]"
                />
                <span className="text-xs font-semibold text-[#08382D]">
                  {tutor.rating}
                </span>
              </div>
              <Btn variant="outline" className="text-xs px-3 py-1.5 flex-shrink-0">
                <MessageCircle size={12} /> Message
              </Btn>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ProgressSection() {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#08382D] flex items-center gap-2">
            <TrendingUp size={18} className="text-[#C9A84C]" />
            Ma progression
          </h2>
        </div>

        <div className="space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-[#08382D]">
                Tajweed
              </span>
              <BadgeInline>75%</BadgeInline>
            </div>
            <div className="w-full h-2.5 bg-[#DFF3EC] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#0F5A47] to-[#C9A84C] rounded-full transition-all"
                style={{ width: "75%" }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-[#08382D]">
                Quran Reading
              </span>
              <BadgeInline>60%</BadgeInline>
            </div>
            <div className="w-full h-2.5 bg-[#DFF3EC] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#0F5A47] to-[#C9A84C] rounded-full transition-all"
                style={{ width: "60%" }}
              />
            </div>
          </div>

          <HifdhProgress completed={6} total={30} />
        </div>
      </CardContent>
    </Card>
  );
}

function HistorySection() {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#08382D]">
            Historique des cours
          </h2>
          <button className="text-xs text-[#0F5A47] font-semibold hover:text-[#C9A84C] transition-colors flex items-center gap-1">
            Voir tout <ChevronRight size={14} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#0F5A47]/10 bg-[#F9F7F2]">
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#0F5A47]/60 uppercase tracking-wide">
                  Cours
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#0F5A47]/60 uppercase tracking-wide hidden sm:table-cell">
                  Tuteur
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#0F5A47]/60 uppercase tracking-wide">
                  Date
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#0F5A47]/60 uppercase tracking-wide hidden md:table-cell">
                  Durée
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-[#0F5A47]/60 uppercase tracking-wide">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody>
              {historyLessons.map((h) => (
                <tr
                  key={h.id}
                  className="border-b border-[#0F5A47]/5 hover:bg-[#DFF3EC]/20 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-[#08382D]">
                    {h.subject}
                  </td>
                  <td className="px-4 py-3 text-[#0F5A47]/70 hidden sm:table-cell">
                    {h.tutor}
                  </td>
                  <td className="px-4 py-3 text-[#0F5A47]/70">{h.date}</td>
                  <td className="px-4 py-3 text-[#0F5A47]/70 hidden md:table-cell">
                    {h.duration}
                  </td>
                  <td className="px-4 py-3">
                    {h.status === "Terminé" ? (
                      <BadgeInline variant="success">Terminé</BadgeInline>
                    ) : (
                      <BadgeInline variant="warning">{h.status}</BadgeInline>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

function CreditsSection() {
  return (
    <Card className="bg-gradient-to-br from-[#0F5A47] to-[#08382D] text-white border-0">
      <CardContent className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
            <Wallet size={20} className="text-[#C9A84C]" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Mes crédits</h2>
            <p className="text-xs text-white/60">1 crédit = 1 heure</p>
          </div>
        </div>

        <div className="text-center py-4">
          <p className="text-5xl font-bold text-[#C9A84C] mb-1">12</p>
          <p className="text-sm text-white/70">crédits disponibles</p>
        </div>

        <div className="space-y-2 mt-4">
          <button className="w-full py-2.5 rounded-xl bg-[#C9A84C] text-[#08382D] font-bold text-sm hover:bg-[#E8D5A3] transition-all flex items-center justify-center gap-2">
            <CreditCard size={16} /> Acheter des crédits
          </button>
          <button className="w-full py-2.5 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-all flex items-center justify-center gap-2">
            <Sparkles size={16} /> Forfaits & abonnements
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

function SuggestionsSection() {
  const suggestions = [
    {
      title: "Réviser la Sourate Al-Mulk",
      type: "Exercice",
      icon: BookOpen,
    },
    {
      title: "Pratiquer la Madd Ard",
      type: "Tajweed",
      icon: PlayCircle,
    },
    {
      title: "Session Hifdh — 20 min",
      type: "Hifdh",
      icon: GraduationCap,
    },
  ];

  return (
    <Card>
      <CardContent className="p-5">
        <h2 className="text-lg font-bold text-[#08382D] mb-4 flex items-center gap-2">
          <Sparkles size={18} className="text-[#C9A84C]" />
          Suggestions pour vous
        </h2>

        <div className="space-y-3">
          {suggestions.map((s, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 rounded-xl bg-[#F9F7F2] hover:bg-[#DFF3EC]/40 transition-all cursor-pointer border border-transparent hover:border-[#C9A84C]/20"
            >
              <div className="w-10 h-10 rounded-lg bg-[#DFF3EC] flex items-center justify-center flex-shrink-0">
                <s.icon size={18} className="text-[#0F5A47]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#08382D] truncate">
                  {s.title}
                </p>
                <p className="text-xs text-[#0F5A47]/60">{s.type}</p>
              </div>
              <ChevronRight
                size={16}
                className="text-[#0F5A47]/40 flex-shrink-0"
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/* ═════════════════ MAIN PAGE ═════════════════ */

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <NextLessonSection />
        <UpcomingListSection />
        <MyTutorsSection />
        <ProgressSection />
        <HistorySection />
      </div>
      <div className="space-y-6">
        <CreditsSection />
        <SuggestionsSection />
      </div>
    </div>
  );
}