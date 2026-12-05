"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, Lock, ShieldCheck } from "lucide-react";
import { clientApiFetch } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await clientApiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), password }),
      });
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#34241C] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-[#F0EBE5] text-[#341F16] p-8 md:p-10 shadow-2xl border border-white/10">
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-[#341F16]/15">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#805231] font-semibold">
              Divine India Homes
            </div>
            <h1 className="text-2xl uppercase tracking-tight font-normal mt-1">
              Admin CMS Login
            </h1>
          </div>
          <div className="w-11 h-11 bg-[#34241C] text-white flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs uppercase tracking-[0.14em] text-[#341F16]/75 mb-1.5"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@divineindiahomes.com"
              className="w-full bg-white border border-[#341F16]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#805231]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs uppercase tracking-[0.14em] text-[#341F16]/75 mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-white border border-[#341F16]/20 px-4 py-3 text-sm focus:outline-none focus:border-[#805231]"
            />
          </div>

          {error && (
            <div className="p-3.5 bg-red-100 border border-red-300 text-red-900 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-intrio w-full disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing In...
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                Sign In Securely
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[#341F16]/15 flex items-center justify-between text-xs text-[#341F16]/70">
          <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#805231]">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Website
          </Link>
        </div>
      </div>
    </div>
  );
}
