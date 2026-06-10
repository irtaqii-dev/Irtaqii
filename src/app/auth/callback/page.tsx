// src/app/auth/callback/page.tsx
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Image from "next/image";

function getHashParams(): Record<string, string> {
  const hash = window.location.hash.substring(1);
  const params: Record<string, string> = {};
  const pairs = hash.split("&");
  for (const pair of pairs) {
    const [key, value] = pair.split("=");
    if (key && value) {
      params[decodeURIComponent(key)] = decodeURIComponent(value);
    }
  }
  return params;
}

function getQueryParams(): Record<string, string> {
  const search = window.location.search.substring(1);
  const params: Record<string, string> = {};
  const pairs = search.split("&");
  for (const pair of pairs) {
    const [key, value] = pair.split("=");
    if (key && value) {
      params[decodeURIComponent(key)] = decodeURIComponent(value);
    }
  }
  return params;
}

export default function AuthCallbackPage() {
  const [status, setStatus] = useState("Traitement en cours...");
  const [error, setError] = useState("");

  useEffect(() => {
    async function handleCallback() {
      console.log("[CALLBACK] URL complète:", window.location.href);
      console.log("[CALLBACK] Hash:", window.location.hash);
      console.log("[CALLBACK] Search:", window.location.search);

      const hashParams = getHashParams();
      const queryParams = getQueryParams();

      const accessToken = hashParams.access_token;
      const refreshToken = hashParams.refresh_token;
      const code = queryParams.code;

      console.log("[CALLBACK] access_token:", !!accessToken);
      console.log("[CALLBACK] refresh_token:", !!refreshToken);
      console.log("[CALLBACK] code:", !!code);

      let user = null;

      // CAS 1: Token dans le hash (implicit grant)
      if (accessToken) {
        console.log("[CALLBACK] Traitement token hash...");
        setStatus("Connexion en cours...");

        const { error: sessionError } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken || "",
        });

        if (sessionError) {
          console.error("[CALLBACK] Erreur setSession:", sessionError.message);
          setError("Erreur de session: " + sessionError.message);
          setTimeout(() => {
            window.location.href = "/login?error=session_failed";
          }, 2000);
          return;
        }

        const { data: userData } = await supabase.auth.getUser();
        user = userData.user;
        console.log("[CALLBACK] User après setSession:", user?.id);
      }

      // CAS 2: Code dans les query params (PKCE)
      else if (code) {
        console.log("[CALLBACK] Traitement code PKCE...");
        setStatus("Échange du code...");

        const { data, error: exchangeError } =
          await supabase.auth.exchangeCodeForSession(code);

        if (exchangeError || !data.session) {
          console.error("[CALLBACK] Erreur exchange:", exchangeError?.message);
          setError("Erreur d'échange: " + (exchangeError?.message || "no session"));
          setTimeout(() => {
            window.location.href = "/login?error=exchange_failed";
          }, 2000);
          return;
        }

        user = data.session.user;
        console.log("[CALLBACK] User après exchange:", user.id);
      }

      // CAS 3: Ni token ni code
      else {
        console.error("[CALLBACK] Ni token ni code trouvé");
        window.location.href = "/login?error=no_auth";
        return;
      }

      if (!user) {
        console.error("[CALLBACK] Pas d'utilisateur");
        window.location.href = "/login?error=no_user";
        return;
      }

      // Stocker les tokens dans les cookies
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData.session) {
        const maxAge = 60 * 60 * 24 * 7;
        document.cookie = `sb-access-token=${sessionData.session.access_token};path=/;max-age=${maxAge};SameSite=Lax`;
        document.cookie = `sb-refresh-token=${sessionData.session.refresh_token};path=/;max-age=${maxAge};SameSite=Lax`;
        console.log("[CALLBACK] Tokens stockés dans cookies");
      }

      // Chercher le profil
      setStatus("Recherche de votre profil...");
      await new Promise((r) => setTimeout(r, 500));

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      console.log("[CALLBACK] Profil:", profile);

      // Déterminer si c'est une connexion Google
      const isGoogleAuth = user.app_metadata?.provider === "google";

      // Déterminer la redirection
      let redirectTo: string;

      if (profile?.role) {
        // Profil existe avec rôle → rediriger directement (peu importe email ou Google)
        if (profile.role === "admin") redirectTo = "/admin/dashboard";
        else if (profile.role === "tutor") redirectTo = "/tutor/dashboard";
        else redirectTo = "/student/dashboard";
        console.log("[CALLBACK] Profil existant avec rôle:", profile.role, "→ redirectTo:", redirectTo);
      } else if (isGoogleAuth) {
        // Première connexion Google → choisir rôle
        redirectTo = "/auth/select-role";
        document.cookie = `oauth-user-id=${user.id};path=/;max-age=${60 * 5};SameSite=Lax`;
        console.log("[CALLBACK] Première connexion Google, redirectTo:", redirectTo);
      } else {
        // Pas de profil + email → student dashboard
        redirectTo = "/student/dashboard";
        console.log("[CALLBACK] Pas de profil (email), redirectTo:", redirectTo);
      }

      setStatus("Redirection...");
      console.log("[CALLBACK] Redirection vers:", redirectTo);
      window.location.href = redirectTo;
    }

    handleCallback();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F5A47] via-[#08382D] to-[#0F5A47] flex flex-col items-center justify-center px-4">
      <div className="mb-6">
        <Image
          src="/logo.png"
          alt="Irtaqii"
          width={80}
          height={80}
          className="rounded-xl"
          priority
        />
      </div>
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center">
        {error ? (
          <>
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-red-600 text-xl">!</span>
            </div>
            <h2 className="text-lg font-bold text-red-600 mb-2">Erreur</h2>
            <p className="text-sm text-[#5A7A6F]">{error}</p>
          </>
        ) : (
          <>
            <div className="w-12 h-12 rounded-full bg-[#DFF3EC] flex items-center justify-center mx-auto mb-4 animate-pulse">
              <div className="w-4 h-4 border-2 border-[#0F5A47] border-t-transparent rounded-full animate-spin" />
            </div>
            <h2 className="text-lg font-bold text-[#08382D] mb-2">{status}</h2>
            <p className="text-sm text-[#5A7A6F]">Veuillez patienter...</p>
          </>
        )}
      </div>
    </div>
  );
}