// src/app/auth/tutor-onboarding/page.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { DollarSign, Languages, BookOpen, Video, MapPin, AlertCircle, Check } from "lucide-react";

const languagesList = ["Français", "Anglais", "Arabe", "Espagnol", "Ourdou", "Turc", "Malais"];
const specialtiesList = ["Tajweed", "Hifdh", "Sirah", "Arabic", "Quran Reading", "Tafsir"];

function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : null;
}

function deleteCookie(name: string) {
  document.cookie = name + "=;path=/;max-age=0;";
}

export default function TutorOnboardingPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState<string | null>(null);

  const [bio, setBio] = useState("");
  const [pays, setPays] = useState("");
  const [tarifHoraire, setTarifHoraire] = useState("25");
  const [langues, setLangues] = useState<string[]>([]);
  const [specialites, setSpecialites] = useState<string[]>([]);
  const [niveauMax, setNiveauMax] = useState("");
  const [videoDemo, setVideoDemo] = useState("");
  const [meetLink, setMeetLink] = useState("");

  useEffect(() => {
    const uid = getCookie("oauth-user-id");
    if (!uid) {
      window.location.href = "/login";
      return;
    }
    setUserId(uid);
  }, []);

  function toggleLangue(lang: string) {
    setLangues((prev) => prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]);
  }

  function toggleSpecialite(spec: string) {
    setSpecialites((prev) => prev.includes(spec) ? prev.filter((s) => s !== spec) : [...prev, spec]);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!userId) return;
    setLoading(true);
    setError("");

    const { data: userData } = await supabase.auth.getUser();
    const name = userData.user?.user_metadata?.full_name || "";

    // Créer le profil tuteur
    const { error: insertError } = await supabase.from("tutor_profiles").insert({
      id: userId,
      bio: bio,
      pays: pays,
      tarif_horaire: parseFloat(tarifHoraire),
      langues_enseignement: langues,
      specialites: specialites,
      niveau_max_eleve: niveauMax,
      video_demo_url: videoDemo,
      meet_link: meetLink,
      status: "pending",
      score_evaluation: 0,
      badges: [],
      rating: 0,
      total_cours: 0,
      total_eleves: 0,
      total_revenus: 0,
    });

    if (insertError) {
      setError("Erreur: " + insertError.message);
      setLoading(false);
      return;
    }

    // Mettre à jour le profil principal avec le nom et le rôle
    await supabase.from("profiles").update({ name: name, role: "tutor" }).eq("id", userId);

    // IMPORTANT : Mettre à jour user_metadata pour que le middleware proxy.ts reconnaisse le rôle
    await supabase.auth.updateUser({
      data: { role: "tutor" }
    });

    // Supprimer le cookie temporaire
    deleteCookie("oauth-user-id");

    // Rediriger vers le dashboard tuteur
    window.location.href = "/tutor/dashboard";
  }

  if (!userId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0F5A47] via-[#08382D] to-[#0F5A47] flex items-center justify-center">
        <p className="text-white/60">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F5A47] via-[#08382D] to-[#0F5A47] flex flex-col items-center px-4 py-8">
      <div className="mb-6">
        <Image src="/logo.png" alt="Irtaqii" width={100} height={100} className="rounded-2xl" priority />
      </div>

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-2xl font-bold text-[#08382D] text-center mb-2 font-[family-name:var(--font-playfair)]">
          Complétez votre profil tuteur
        </h1>
        <p className="text-sm text-[#0F5A47]/60 text-center mb-8">
          Ces informations aideront les élèves à vous trouver
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-center gap-2">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Biographie */}
          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-2">Biographie</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              required
              rows={3}
              placeholder="Présentez-vous en quelques lignes..."
              className="w-full px-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D] resize-none"
            />
          </div>

          {/* Pays */}
          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-2">Pays</label>
            <div className="relative">
              <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40" />
              <input
                type="text"
                value={pays}
                onChange={(e) => setPays(e.target.value)}
                required
                placeholder="Ex: Maroc, France, Canada..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]"
              />
            </div>
          </div>

          {/* Tarif horaire */}
          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-2">Tarif horaire ($)</label>
            <div className="relative">
              <DollarSign size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40" />
              <input
                type="number"
                min={12}
                max={50}
                value={tarifHoraire}
                onChange={(e) => setTarifHoraire(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]"
              />
            </div>
            <input
              type="range"
              min={12}
              max={50}
              value={tarifHoraire}
              onChange={(e) => setTarifHoraire(e.target.value)}
              className="w-full mt-2 accent-[#0F5A47]"
            />
            <p className="text-xs text-[#0F5A47]/50 mt-1">$12 - $50 par heure</p>
          </div>

          {/* Langues */}
          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-2">Langues enseignées</label>
            <div className="flex flex-wrap gap-2">
              {languagesList.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => toggleLangue(lang)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all cursor-pointer ${
                    langues.includes(lang)
                      ? "border-[#0F5A47] bg-[#DFF3EC] text-[#0F5A47]"
                      : "border-gray-200 text-gray-500 hover:border-[#C9A84C]/50"
                  }`}
                >
                  {langues.includes(lang) && <Check size={10} className="inline mr-1" />}
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Spécialités */}
          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-2">Spécialités</label>
            <div className="flex flex-wrap gap-2">
              {specialtiesList.map((spec) => (
                <button
                  key={spec}
                  type="button"
                  onClick={() => toggleSpecialite(spec)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all cursor-pointer ${
                    specialites.includes(spec)
                      ? "border-[#0F5A47] bg-[#DFF3EC] text-[#0F5A47]"
                      : "border-gray-200 text-gray-500 hover:border-[#C9A84C]/50"
                  }`}
                >
                  {specialites.includes(spec) && <Check size={10} className="inline mr-1" />}
                  {spec}
                </button>
              ))}
            </div>
          </div>

          {/* Niveau max */}
          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-2">Niveau maximum des élèves</label>
            <select
              value={niveauMax}
              onChange={(e) => setNiveauMax(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D] appearance-none"
            >
              <option value="">Choisir un niveau</option>
              <option value="debutant">Débutant</option>
              <option value="intermediaire">Intermédiaire</option>
              <option value="avance">Avancé</option>
              <option value="tous_niveaux">Tous niveaux</option>
            </select>
          </div>

          {/* Vidéo démo */}
          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-2">Lien vidéo démo (YouTube)</label>
            <div className="relative">
              <Video size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40" />
              <input
                type="url"
                value={videoDemo}
                onChange={(e) => setVideoDemo(e.target.value)}
                placeholder="https://youtube.com/..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]"
              />
            </div>
          </div>

          {/* Google Meet */}
          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-2">Lien Google Meet (optionnel)</label>
            <div className="relative">
              <BookOpen size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40" />
              <input
                type="url"
                value={meetLink}
                onChange={(e) => setMeetLink(e.target.value)}
                placeholder="https://meet.google.com/..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl bg-[#0F5A47] text-white font-bold hover:bg-[#08382D] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-lg"
          >
            {loading ? "Enregistrement..." : "Continuer vers mon dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}