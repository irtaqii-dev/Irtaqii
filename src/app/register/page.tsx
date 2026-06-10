// src/app/register/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@supabase/supabase-js";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Globe,
  ChevronLeft,
  BookOpen,
  GraduationCap,
  Users,
  Check,
  Video,
  DollarSign,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

const countries = [
  "France",
  "Maroc",
  "Algérie",
  "Tunisie",
  "Égypte",
  "Émirats Arabes Unis",
  "Arabie Saoudite",
  "Canada",
  "Royaume-Uni",
  "États-Unis",
  "Belgique",
  "Suisse",
  "Qatar",
  "Koweït",
];

const languagesList = [
  "Français",
  "Anglais",
  "Arabe",
  "Espagnol",
  "Ourdou",
  "Turc",
  "Malais",
];

const specialtiesList = [
  "Tajweed",
  "Hifdh",
  "Sirah",
  "Arabic",
  "Quran Reading",
  "Tafsir",
];

function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  icon: Icon,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#08382D] mb-1.5">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40"
          />
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          placeholder={placeholder}
          className={`w-full pr-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D] ${Icon ? "pl-10" : "pl-4"}`}
        />
      </div>
    </div>
  );
}

function PasswordField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label className="block text-sm font-semibold text-[#08382D] mb-1.5">
        {label}
      </label>
      <div className="relative">
        <Lock
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40"
        />
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          minLength={8}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40 hover:text-[#0F5A47] transition-all"
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState<"student" | "tutor" | "parent" | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [country, setCountry] = useState("");
  const [preferredLang, setPreferredLang] = useState("");
  const [taughtLangs, setTaughtLangs] = useState<string[]>([]);
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [hourlyRate, setHourlyRate] = useState("25");
  const [bio, setBio] = useState("");
  const [videoLink, setVideoLink] = useState("");

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  async function handleGoogle() {
    console.log("[REGISTER GOOGLE] Démarrage OAuth Google");
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        queryParams: {
          access_type: "offline",
          prompt: "consent",
        },
      },
    });
    console.log("[REGISTER GOOGLE] Résultat:", { data, error });
    if (error) {
      console.error("[REGISTER GOOGLE] Erreur:", error.message);
      setError("Erreur Google OAuth: " + error.message);
    }
  }

  function toggleLang(lang: string) {
    setTaughtLangs((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  }

  function toggleSpecialty(s: string) {
    setSpecialties((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setConfirmed(false);
    console.log("[REGISTER] Début inscription, rôle:", role);

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }
    if (!role) {
      setError("Veuillez sélectionner un rôle.");
      return;
    }

    setLoading(true);

    const metadata = {
      first_name: firstName,
      last_name: lastName,
      role: role,
      country,
      preferred_language: preferredLang,
      taught_languages: role === "tutor" ? taughtLangs : undefined,
      specialties: role === "tutor" ? specialties : undefined,
      hourly_rate: role === "tutor" ? parseInt(hourlyRate) : undefined,
      bio: role === "tutor" ? bio : undefined,
      video_demo: role === "tutor" ? videoLink : undefined,
    };

    console.log("[REGISTER] Metadata envoyée:", metadata);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata,
        emailRedirectTo: `${window.location.origin}/auth/confirm`,
      },
    });

    console.log("[REGISTER] Résultat signUp:", { data, signUpError });

    if (signUpError) {
      console.error("[REGISTER] Erreur signUp:", signUpError.message);
      if (signUpError.message.includes("already registered") || signUpError.message.includes("User already registered")) {
        setError("Un compte existe déjà avec cet email. Veuillez vous connecter.");
      } else if (signUpError.message.includes("weak")) {
        setError("Mot de passe trop faible. Utilisez au moins 8 caractères.");
      } else {
        setError(signUpError.message);
      }
      setLoading(false);
      return;
    }

    if (data.user) {
      console.log("[REGISTER] Utilisateur créé:", data.user.id);
      console.log("[REGISTER] Rôle stocké dans metadata:", data.user.user_metadata?.role);
      setRegisteredEmail(email);
      setConfirmed(true);
    } else {
      console.error("[REGISTER] Pas d'utilisateur retourné");
      setError("Une erreur s'est produite lors de la création du compte.");
    }

    setLoading(false);
  }

  const roleCards = [
    {
      key: "student" as const,
      icon: GraduationCap,
      title: "Élève",
      desc: "J'apprends le Coran",
      color: "from-emerald-400 to-teal-500",
    },
    {
      key: "tutor" as const,
      icon: BookOpen,
      title: "Tuteur",
      desc: "J'enseigne le Coran",
      color: "from-amber-400 to-orange-500",
    },
    {
      key: "parent" as const,
      icon: Users,
      title: "Parent",
      desc: "Je gère mes enfants",
      color: "from-sky-400 to-blue-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F5A47] via-[#08382D] to-[#0F5A47] flex flex-col items-center justify-center px-4 py-12">
      <div className="mb-8 fade-in">
        <Image
          src="/logo.png"
          alt="Irtaqii"
          width={120}
          height={120}
          className="rounded-2xl"
          priority
        />
      </div>

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8 fade-in">
        {confirmed ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-[#DFF3EC] flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-[#0F5A47]" />
            </div>
            <h2 className="text-xl font-bold text-[#08382D] mb-3 font-[family-name:var(--font-playfair)]">
              Compte créé avec succès !
            </h2>
            <p className="text-sm text-[#0F5A47]/70 mb-2">
              Un email de confirmation a été envoyé à <strong>{registeredEmail}</strong>.
            </p>
            <p className="text-sm text-[#0F5A47]/70 mb-6">
              Cliquez sur le lien dans l'email pour activer votre compte, puis connectez-vous.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F5A47] text-white font-bold hover:bg-[#08382D] transition-all"
            >
              Aller à la connexion
            </Link>
          </div>
        ) : (
          <>
            {step === 1 && (
              <>
                <h1 className="text-2xl font-bold text-[#08382D] text-center mb-2 font-[family-name:var(--font-playfair)]">
                  Rejoindre Irtaqii
                </h1>
                <p className="text-sm text-[#0F5A47]/60 text-center mb-8">
                  Choisissez votre profil pour commencer
                </p>

                {error && (
                  <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-center gap-2">
                    <AlertCircle size={16} /> {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  {roleCards.map((rc) => (
                    <button
                      key={rc.key}
                      onClick={() => {
                        setRole(rc.key);
                        setStep(2);
                      }}
                      className={`flex flex-col items-center gap-3 p-5 rounded-2xl border-2 transition-all cursor-pointer hover:shadow-lg group ${
                        role === rc.key
                          ? "border-[#0F5A47] shadow-lg bg-[#DFF3EC]/30"
                          : "border-gray-200 hover:border-[#C9A84C]/50 bg-white"
                      }`}
                    >
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${rc.color} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}
                      >
                        <rc.icon size={28} className="text-white" />
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-[#08382D]">{rc.title}</p>
                        <p className="text-xs text-[#0F5A47]/60 mt-0.5">
                          {rc.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-[#0F5A47]/50 font-medium">
                      OU
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleGoogle}
                  disabled={loading}
                  className="w-full py-3 rounded-xl border-2 border-[#0F5A47]/15 text-[#08382D] font-bold hover:bg-[#F9F7F2] hover:border-[#0F5A47]/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Globe size={18} className="text-[#0F5A47]" />
                  Continuer avec Google
                </button>

                <p className="text-center text-sm text-[#0F5A47]/60 mt-6">
                  Déjà un compte ?{" "}
                  <Link
                    href="/login"
                    className="text-[#0F5A47] font-bold hover:text-[#C9A84C] transition-colors"
                  >
                    Se connecter
                  </Link>
                </p>
              </>
            )}

            {step === 2 && role && (
              <>
                <button
                  onClick={() => {
                    setStep(1);
                    setRole(null);
                    setError("");
                  }}
                  className="flex items-center gap-1 text-sm text-[#0F5A47]/60 hover:text-[#0F5A47] mb-4 transition-all cursor-pointer"
                >
                  <ChevronLeft size={16} /> Retour
                </button>

                <h1 className="text-2xl font-bold text-[#08382D] mb-1 font-[family-name:var(--font-playfair)]">
                  Créer un compte{" "}
                  {role === "student"
                    ? "élève"
                    : role === "tutor"
                      ? "tuteur"
                      : "parent"}
                </h1>
                <p className="text-sm text-[#0F5A47]/60 mb-6">
                  Remplissez vos informations ci-dessous
                </p>

                {error && (
                  <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-center gap-2">
                    <AlertCircle size={16} /> {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <InputField
                      label="Prénom"
                      value={firstName}
                      onChange={setFirstName}
                      placeholder="Prénom"
                      required
                    />
                    <InputField
                      label="Nom"
                      value={lastName}
                      onChange={setLastName}
                      placeholder="Nom"
                      required
                    />
                  </div>

                  <InputField
                    label="Email"
                    type="email"
                    value={email}
                    onChange={setEmail}
                    placeholder="votre@email.com"
                    required
                    icon={Mail}
                  />

                  <PasswordField
                    label="Mot de passe"
                    value={password}
                    onChange={setPassword}
                    placeholder="Min. 8 caractères"
                  />

                  <PasswordField
                    label="Confirmer le mot de passe"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    placeholder="Répétez le mot de passe"
                  />

                  <div>
                    <label className="block text-sm font-semibold text-[#08382D] mb-1.5">
                      Pays
                    </label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D] appearance-none"
                    >
                      <option value="">Sélectionnez votre pays</option>
                      {countries.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {role !== "tutor" && (
                    <div>
                      <label className="block text-sm font-semibold text-[#08382D] mb-1.5">
                        Langue préférée
                      </label>
                      <select
                        value={preferredLang}
                        onChange={(e) => setPreferredLang(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D] appearance-none"
                      >
                        <option value="">Choisir une langue</option>
                        {["Français", "Anglais", "Arabe"].map((l) => (
                          <option key={l} value={l}>
                            {l}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {role === "tutor" && (
                    <>
                      <div>
                        <label className="block text-sm font-semibold text-[#08382D] mb-2">
                          Langues enseignées
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {languagesList.map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              onClick={() => toggleLang(lang)}
                              className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all cursor-pointer ${
                                taughtLangs.includes(lang)
                                  ? "border-[#0F5A47] bg-[#DFF3EC] text-[#0F5A47]"
                                  : "border-gray-200 text-gray-500 hover:border-[#C9A84C]/50"
                              }`}
                            >
                              {taughtLangs.includes(lang) && (
                                <Check size={10} className="inline mr-1" />
                              )}
                              {lang}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#08382D] mb-2">
                          Spécialités
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {specialtiesList.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => toggleSpecialty(s)}
                              className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all cursor-pointer ${
                                specialties.includes(s)
                                  ? "border-[#0F5A47] bg-[#DFF3EC] text-[#0F5A47]"
                                  : "border-gray-200 text-gray-500 hover:border-[#C9A84C]/50"
                              }`}
                            >
                              {specialties.includes(s) && (
                                <Check size={10} className="inline mr-1" />
                              )}
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#08382D] mb-1.5">
                          Tarif horaire ($)
                        </label>
                        <div className="relative">
                          <DollarSign
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40"
                          />
                          <input
                            type="number"
                            min={12}
                            max={50}
                            value={hourlyRate}
                            onChange={(e) => setHourlyRate(e.target.value)}
                            required
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]"
                          />
                        </div>
                        <input
                          type="range"
                          min={12}
                          max={50}
                          value={hourlyRate}
                          onChange={(e) => setHourlyRate(e.target.value)}
                          className="w-full mt-2 accent-[#0F5A47]"
                        />
                        <p className="text-xs text-[#0F5A47]/50 mt-1">
                          $12 - $50 par heure
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#08382D] mb-1.5">
                          Biographie
                        </label>
                        <textarea
                          value={bio}
                          onChange={(e) => setBio(e.target.value)}
                          maxLength={500}
                          rows={3}
                          placeholder="Présentez-vous en quelques lignes..."
                          className="w-full px-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D] resize-none"
                        />
                        <p className="text-xs text-[#0F5A47]/50 mt-1 text-right">
                          {bio.length}/500
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-[#08382D] mb-1.5">
                          Vidéo démo
                        </label>
                        <div className="relative">
                          <Video
                            size={16}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40"
                          />
                          <input
                            type="url"
                            value={videoLink}
                            onChange={(e) => setVideoLink(e.target.value)}
                            placeholder="Lien YouTube de votre démo"
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-[#0F5A47] text-white font-bold hover:bg-[#08382D] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer mt-2"
                  >
                    {loading ? "Création en cours..." : "Créer mon compte"}
                  </button>
                </form>

                <p className="text-center text-sm text-[#0F5A47]/60 mt-6">
                  Déjà un compte ?{" "}
                  <Link
                    href="/login"
                    className="text-[#0F5A47] font-bold hover:text-[#C9A84C] transition-colors"
                  >
                    Se connecter
                  </Link>
                </p>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}