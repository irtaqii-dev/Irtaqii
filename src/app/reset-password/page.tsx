// src/app/reset-password/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@supabase/supabase-js";
import { Mail, ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?type=recovery`,
    });

    if (resetError) setError(resetError.message);
    else setSent(true);

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F5A47] via-[#08382D] to-[#0F5A47] flex flex-col items-center justify-center px-4 py-12">
      <div className="mb-8 fade-in">
        <Image src="/logo.png" alt="Irtaqii" width={120} height={120} className="rounded-2xl" priority />
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 fade-in">
        {!sent ? (
          <>
            <h1 className="text-2xl font-bold text-[#08382D] text-center mb-2 font-[family-name:var(--font-playfair)]">Mot de passe oublié</h1>
            <p className="text-sm text-[#0F5A47]/60 text-center mb-6">Entrez votre email et nous vous enverrons un lien pour réinitialiser votre mot de passe.</p>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-center gap-2">
                <AlertCircle size={16} /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#08382D] mb-1.5">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F5A47]/40" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="votre@email.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#0F5A47]/15 text-sm focus:outline-none focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 bg-[#F9F7F2] transition-all text-[#08382D]" />
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="w-full py-3 rounded-xl bg-[#0F5A47] text-white font-bold hover:bg-[#08382D] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer mt-2">
                {loading ? "Envoi en cours..." : "Envoyer le lien"}
              </button>
            </form>

            <p className="text-center text-sm text-[#0F5A47]/60 mt-6">
              <Link href="/login" className="text-[#0F5A47] font-bold hover:text-[#C9A84C] transition-colors inline-flex items-center gap-1">
                <ArrowLeft size={14} /> Retour à la connexion
              </Link>
            </p>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-[#DFF3EC] flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-[#0F5A47]" />
            </div>
            <h2 className="text-xl font-bold text-[#08382D] mb-2 font-[family-name:var(--font-playfair)]">Lien envoyé !</h2>
            <p className="text-sm text-[#0F5A47]/60 mb-6">
              Si un compte existe avec cet email (<span className="font-semibold text-[#08382D]">{email}</span>), un lien de réinitialisation a été envoyé. Vérifiez votre boîte de réception.
            </p>
            <Link href="/login" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F5A47] text-white font-bold hover:bg-[#08382D] transition-all">
              <ArrowLeft size={16} /> Retour à la connexion
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}