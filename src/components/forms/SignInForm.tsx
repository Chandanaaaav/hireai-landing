"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, KeyRound, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const authConfigured = Boolean(siteConfig.api.signInEndpoint);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (password.trim().length < 6) {
      setError("Please enter your workspace password.");
      return;
    }

    if (!authConfigured) {
      setError(
        "Workspace authentication backend is not configured in this standalone frontend (set NEXT_PUBLIC_AUTH_API_URL or NEXT_PUBLIC_HIREAI_SIGNIN_URL)."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(siteConfig.api.signInEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        throw new Error("Sign in failed");
      }
      router.push("/");
    } catch {
      setError("Unable to sign in. Please verify your credentials or contact your workspace administrator.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-[30px] border border-[#E4E4E4] bg-white p-7 sm:p-9 shadow-[0_8px_30px_rgba(26,28,30,0.06)]">
      <div className="flex items-center gap-3">
        <span
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F9D460] text-[#1A1C1E]"
          aria-hidden="true"
        >
          <KeyRound className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-xl font-bold text-[#1A1C1E]">Workspace Sign In</h2>
          <p className="text-xs text-[#8A8B8C]">
            Admin · Recruiter · Hiring Manager · Viewer
          </p>
        </div>
      </div>

      {!authConfigured && (
        <div
          role="note"
          className="mt-5 rounded-2xl border border-[#F49426]/40 bg-[#FFFCF5] p-3.5 text-xs text-[#1A1C1E]"
        >
          <strong>Configuration Required:</strong> Connect your HireAI auth service via{" "}
          <code className="rounded bg-[#EFEFEF] px-1 py-0.5">NEXT_PUBLIC_HIREAI_SIGNIN_URL</code>{" "}
          or{" "}
          <code className="rounded bg-[#EFEFEF] px-1 py-0.5">NEXT_PUBLIC_AUTH_API_URL</code>.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="signin-email" className="block text-sm font-semibold text-[#1A1C1E]">
            Work Email
          </label>
          <input
            id="signin-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="recruiter@company.com"
            className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-3 text-sm text-[#1A1C1E] focus:border-[#272B69] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="signin-password" className="block text-sm font-semibold text-[#1A1C1E]">
            Password
          </label>
          <input
            id="signin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-3 text-sm text-[#1A1C1E] focus:border-[#272B69] focus:bg-white focus:outline-none"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-2xl bg-[#EB9288]/25 border border-[#CF3E2A]/30 p-3.5 text-xs sm:text-sm text-[#1A1C1E]"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-[#CF3E2A] mt-0.5" aria-hidden="true" />
            <p>{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F49426] hover:bg-[#E08218] disabled:opacity-60 text-[#1A1C1E] font-semibold text-base min-h-[44px] px-6 py-2.5 transition-colors cursor-pointer"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{loading ? "Signing in..." : "Sign in"}</span>
        </button>
      </form>

      <p className="mt-6 text-center text-xs sm:text-sm text-[#444748]">
        New to HireAI?{" "}
        <Link href="/contact?intent=start" className="font-semibold text-[#272B69] underline underline-offset-4">
          Start for free
        </Link>
      </p>
    </div>
  );
}
