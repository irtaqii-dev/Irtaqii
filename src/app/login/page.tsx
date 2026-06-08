// src/app/login/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@supabase/supabase-js";
import { Mail, Lock, Eye, EyeOff, Globe } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      if (error.message.includes("Invalid login")) setError("Email ou mot de passe incorrect.");
      else if (error.message.includes("Email not confirmed")) setError("Veuillez confirmer votre email avant de vous connecter.");
      else setError(error.message);
    }
    setLoading(false);
  }

  async function handleGoogle() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F5A47] via-[#08382D] to-[#0F5A47] flex flex-col items-center justify-center px-4 py-12">
      <div className="mb-8 fade-in">
        <Image src="/logo.png" alt="Irtaqii" width={120} height={120} className="rounded-2xl" priority />
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 fade-in">
        <h1 className="text-2xl font-bold text-[#08382D] text-center mb-2 font-[family-name:var(--font-playfair)]">Connexion à Irtaqii</h1>
        <p className="text-sm text-[#0F5A47]/60 text-center mb-6">Accédez à votre espace d&apos;apprentissage</p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">{error}</div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-1.5">Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40" />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="votre@email.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#08382D] mb-1.5">Mot de passe</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40" />
              <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40 hover:text-[#0F5A47] transition-all">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl bg-[#0F5A47] text-white font-bold hover:bg-[#08382D] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer mt-2">
            {loading ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
          <div className="relative flex justify-center text-sm"><span className="px-4 bg-white text-[#0F5A47]/50 font-medium">OU</span></div>
        </div>

        <button onClick={handleGoogle}
          className="w-full py-3 rounded-xl border-2 border-[#0F5A47]/15 text-[#08382D] font-bold hover:bg-[#F9F7F2] hover:border-[#0F5A47]/25 transition-all flex items-center justify-center gap-2 cursor-pointer">
          <Globe size={18} className="text-[#0F5A47]" /> Continuer avec Google
        </button>

        <div className="mt-6 text-center space-y-2">
          <p className="text-sm text-[#0F5A47]/60">Pas encore de compte ? <Link href="/register" className="text-[#0F5A47] font-bold hover:text-[#C9A84C] transition-colors">Créer un compte</Link></p>
          <p className="text-sm text-[#0F5A47]/60"><Link href="/reset-password" className="text-[#0F5A47] font-medium hover:text-[#C9A84C] transition-colors">Mot de passe oublié ?</Link></p>
        </div>
      </div>
    </div>
  );
}