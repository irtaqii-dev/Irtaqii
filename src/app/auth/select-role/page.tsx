// src/app/auth/select-role/page.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { GraduationCap, BookOpen, Users, AlertCircle } from "lucide-react";

function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : null;
}

function deleteCookie(name: string) {
  document.cookie = name + "=;path=/;max-age=0;";
}

export default function SelectRolePage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const uid = getCookie("oauth-user-id");
    console.log("[SELECT-ROLE] Cookie oauth-user-id:", uid ? "présent" : "absent");
    if (!uid) {
      window.location.href = "/login";
      return;
    }
    setUserId(uid);
  }, []);

  async function handleSelectRole(role: "student" | "tutor" | "parent") {
    if (!userId) return;
    setLoading(true);
    setError("");
    console.log("[SELECT-ROLE] Rôle choisi:", role, "pour user:", userId);

    // Récupérer l'utilisateur depuis Supabase
    const { data: userData, error: userError } = await supabase.auth.getUser();
    console.log("[SELECT-ROLE] getUser:", { userData, userError });

    if (userError || !userData.user) {
      console.error("[SELECT-ROLE] Pas d'utilisateur");
      setError("Erreur: utilisateur non connecté");
      setLoading(false);
      return;
    }

    const email = userData.user.email || "";
    const name = userData.user.user_metadata?.full_name || "";

    // Vérifier si le profil existe déjà
    const { data: existingProfile } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", userId)
      .single();

    console.log("[SELECT-ROLE] Profil existant:", existingProfile);

    let result;
    if (existingProfile) {
      // Profil existe → METTRE À JOUR le rôle
      console.log("[SELECT-ROLE] Mise à jour du profil existant");
      result = await supabase
        .from("profiles")
        .update({
          role: role,
          name: name,
          email: email,
          avatar_url: userData.user.user_metadata?.avatar_url || null,
        })
        .eq("id", userId);
    } else {
      // Profil n'existe pas → CRÉER
      console.log("[SELECT-ROLE] Création du profil");
      result = await supabase.from("profiles").insert({
        id: userId,
        email: email,
        role: role,
        name: name,
        avatar_url: userData.user.user_metadata?.avatar_url || null,
      });
    }

    console.log("[SELECT-ROLE] Résultat:", result);

    if (result.error) {
      console.error("[SELECT-ROLE] Erreur:", result.error.message);
      setError("Erreur lors de la création du profil: " + result.error.message);
      setLoading(false);
      return;
    }

    // Rediriger selon le rôle
    if (role === "tutor") {
      // NE PAS supprimer le cookie — tutor-onboarding en a besoin
      console.log("[SELECT-ROLE] Redirection vers tutor-onboarding");
      window.location.href = "/auth/tutor-onboarding";
      return;
    }

    // Supprimer le cookie seulement pour student/parent
    deleteCookie("oauth-user-id");
    console.log("[SELECT-ROLE] Cookie supprimé");

    let redirectTo = "/student/dashboard";
    console.log("[SELECT-ROLE] Redirection vers:", redirectTo);
    window.location.href = redirectTo;
  }

  if (!userId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0F5A47] via-[#08382D] to-[#0F5A47] flex items-center justify-center">
        <p className="text-white/60 text-sm">Chargement...</p>
      </div>
    );
  }

  const roles = [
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
      <div className="mb-8">
        <Image src="/logo.png" alt="Irtaqii" width={120} height={120} className="rounded-2xl" priority />
      </div>

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-2xl font-bold text-[#08382D] text-center mb-2 font-[family-name:var(--font-playfair)]">
          Bienvenue sur Irtaqii !
        </h1>
        <p className="text-sm text-[#0F5A47]/60 text-center mb-8">
          Choisissez votre profil pour commencer
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-center gap-2">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {roles.map((r) => (
            <button
              key={r.key}
              onClick={() => handleSelectRole(r.key)}
              disabled={loading}
              className="flex flex-col items-center gap-3 p-5 rounded-2xl border-2 border-gray-200 hover:border-[#0F5A47] hover:shadow-lg hover:bg-[#DFF3EC]/30 transition-all cursor-pointer disabled:opacity-50"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${r.color} flex items-center justify-center shadow-md`}>
                <r.icon size={28} className="text-white" />
              </div>
              <div className="text-center">
                <p className="font-bold text-[#08382D]">{r.title}</p>
                <p className="text-xs text-[#0F5A47]/60 mt-0.5">{r.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}