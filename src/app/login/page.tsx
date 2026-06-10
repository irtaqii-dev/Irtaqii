// src/app/login/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";  // ← REMPLACE createClient
import { Mail, Lock, Eye, EyeOff, Globe, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    console.log("[LOGIN] Début login pour:", email);

    try {
      const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      console.log("[LOGIN] Résultat:", { loginData, loginError });

      if (loginError) {
        console.error("[LOGIN] Erreur:", loginError.message);
        if (loginError.message.includes("Invalid login")) {
          setError("Email ou mot de passe incorrect.");
        } else if (loginError.message.includes("Email not confirmed")) {
          setError("Veuillez confirmer votre email avant de vous connecter.");
        } else {
          setError(loginError.message);
        }
        setLoading(false);
        return;
      }

      if (!loginData.user) {
        console.error("[LOGIN] Pas d'utilisateur");
        setError("Une erreur s'est produite. Veuillez réessayer.");
        setLoading(false);
        return;
      }

      console.log("[LOGIN] Utilisateur:", loginData.user.id);

      // Stocker les tokens dans les cookies
      if (loginData.session) {
        const accessToken = loginData.session.access_token;
        const refreshToken = loginData.session.refresh_token;
        const maxAge = 60 * 60 * 24 * 7;

        document.cookie = `sb-access-token=${accessToken};path=/;max-age=${maxAge};SameSite=Lax${process.env.NODE_ENV === "production" ? ";Secure" : ""}`;
        document.cookie = `sb-refresh-token=${refreshToken};path=/;max-age=${maxAge};SameSite=Lax${process.env.NODE_ENV === "production" ? ";Secure" : ""}`;

        console.log("[LOGIN] Tokens stockés");
      }

      await new Promise((r) => setTimeout(r, 500));

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", loginData.user.id)
        .single();

      console.log("[LOGIN] Profil:", { profile, profileError });

      let userRole = profile?.role;

      if (!profile || profileError) {
        console.log("[LOGIN] Profil inexistant, création...");
        const userMetadata = loginData.user.user_metadata || {};
        const { error: insertError, data: insertedProfile } = await supabase
          .from("profiles")
          .insert({
            id: loginData.user.id,
            email: loginData.user.email,
            role: "student",
            first_name: userMetadata.first_name || "",
            last_name: userMetadata.last_name || "",
            country: userMetadata.country || null,
            preferred_language: userMetadata.preferred_language || null,
            avatar_url: null,
          })
          .select()
          .single();

        console.log("[LOGIN] Profil créé:", { insertedProfile, insertError });

        if (!insertError) {
          userRole = "student";
        }
      }

      console.log("[LOGIN] Rôle final:", userRole);
      setLoading(false);

      let redirectUrl = "/student/dashboard";
      if (userRole === "admin") redirectUrl = "/admin/dashboard";
      else if (userRole === "tutor") redirectUrl = "/tutor/dashboard";

      console.log("[LOGIN] Redirection:", redirectUrl);
      window.location.href = redirectUrl;
    } catch (err: any) {
      console.error("[LOGIN] Exception:", err);
      setError("Erreur inattendue: " + err.message);
      setLoading(false);
    }
  }

  async function handleGoogle() {
    console.log("[GOOGLE] Démarrage OAuth");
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

    console.log("[GOOGLE] Résultat:", { data, error });

    if (error) {
      console.error("[GOOGLE] Erreur:", error.message);
      setError("Erreur Google OAuth: " + error.message);
    }
  }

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

      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 fade-in">
        <h1 className="text-2xl font-bold text-[#08382D] text-center mb-2 font-[family-name:var(--font-playfair)]">
          Connexion à Irtaqii
        </h1>
        <p className="text-sm text-[#0F5A47]/60 text-center mb-6">
          Accédez à votre espace d&apos;apprentissage
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-center gap-2">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="votre@email.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-1.5">
              Mot de passe
            </label>
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40"
              />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40 hover:text-[#0F5A47] transition-all"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#0F5A47] text-white font-bold hover:bg-[#08382D] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer mt-2"
          >
            {loading ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>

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

        <div className="mt-6 text-center space-y-2">
          <p className="text-sm text-[#0F5A47]/60">
            Pas encore de compte ?{" "}
            <Link
              href="/register"
              className="text-[#0F5A47] font-bold hover:text-[#C9A84C] transition-colors"
            >
              Créer un compte
            </Link>
          </p>
          <p className="text-sm text-[#0F5A47]/60">
            <Link
              href="/reset-password"
              className="text-[#0F5A47] font-medium hover:text-[#C9A84C] transition-colors"
            >
              Mot de passe oublié ?
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}