"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useConfirmRegistration, useRegister } from "@/features/auth/hooks";
import type { ConfirmInput } from "@/features/auth/types";
import { homeForRole } from "@/features/auth/utils";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Layers,
  Lock,
  Mail,
  ShieldCheck,
  TrendingUp,
  Zap,
  UserRound,
} from "lucide-react";

export default function SignupScreen() {
  const router = useRouter();
  const register = useRegister();
  const confirm = useConfirmRegistration();
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordsMatch =
    form.confirmPassword.length > 0 && form.password === form.confirmPassword;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (form.password !== form.confirmPassword || form.password.length < 12) {
      return;
    }
    try {
      await register.mutateAsync({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
    } catch {
      /* Mutation error is rendered below. */
    }
  };

  const handleConfirm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const challenge = register.data?.challenge;
    if (!challenge) return;
    const input: ConfirmInput = {
      challengeToken: challenge.challengeToken,
      answers: challenge.positions.map((position) => ({
        position,
        word: (answers[position] ?? "").trim(),
      })),
    };
    try {
      const result = await confirm.mutateAsync(input);
      if (result.user) router.replace(homeForRole(result.user.role));
    } catch {
      /* Confirmation errors are rendered in the challenge form. */
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#FFFFFF] text-slate-700 lg:h-screen lg:min-h-0 lg:overflow-hidden">
      {/* Ambient orange lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-64 h-[420px] w-[420px] rounded-full border border-blue-600/20 bg-blue-600/[0.035] shadow-[0_0_80px_rgba(249,115,22,0.08)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[300px] -left-[120px] h-[380px] w-[580px] rotate-[12deg] rounded-[50%] border border-blue-600/30 bg-gradient-to-t from-blue-600/20 via-blue-600/[0.04] to-transparent blur-[1px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-200px] left-[-70px] h-[300px] w-[480px] rounded-full bg-blue-700/[0.08] blur-[80px]"
      />

      {/* Header */}
      <header className="relative z-10 shrink-0 border-b border-slate-200">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center px-4 sm:px-6 lg:px-12">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-[0_0_18px_rgba(249,115,22,0.2)]">
              <Layers className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Lumina<span className="text-blue-500">Trade</span>
            </span>
          </Link>

        </div>
      </header>

      {/* Main signup content */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] flex-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:gap-14 lg:overflow-hidden lg:px-12 lg:py-6">
        {/* Intro */}
        <section className="max-w-[520px]">
          <div className="mb-4 flex items-center gap-3">
            <span className="rounded-full border border-blue-600/70 bg-blue-600/[0.08] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-blue-500">
              Create <span className="text-blue-600">your account</span>
            </span>
            <span className="hidden h-px flex-1 bg-gradient-to-r from-stone-700 to-transparent sm:block" />
          </div>

          <h1 className="text-4xl font-bold leading-[0.98] tracking-tight text-slate-900 sm:text-5xl lg:text-[4rem]">
            Start your
            <br />
            <span className="font-light italic text-blue-600">journey.</span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
            Join LuminaTrade today and unlock institutional-grade investment
            opportunities.
          </p>

          <div className="mt-8 grid max-w-[520px] grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3 sm:gap-4 sm:border-0 sm:pt-0">
            <div className="flex items-center gap-2.5 sm:block">
              <ShieldCheck className="h-6 w-6 shrink-0 text-blue-600 sm:mb-2" />
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Secure &amp; Trusted
                </p>
                <p className="mt-0.5 text-[10px] leading-4 text-slate-500">
                  Your assets, our priority.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 border-slate-200 sm:block sm:border-l sm:pl-4">
              <TrendingUp className="h-6 w-6 shrink-0 text-blue-600 sm:mb-2" />
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  High Returns
                </p>
                <p className="mt-0.5 text-[10px] leading-4 text-slate-500">
                  Grow your wealth.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 border-slate-200 sm:block sm:border-l sm:pl-4">
              <Zap className="h-6 w-6 shrink-0 text-blue-600 sm:mb-2" />
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Fast Onboarding
                </p>
                <p className="mt-0.5 text-[10px] leading-4 text-slate-500">
                  Get started in minutes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Signup form */}
        <section className="w-full lg:self-center">
          <div className="mx-auto max-w-[460px] rounded-2xl border border-blue-400/20 bg-white/[0.045] p-5 shadow-[0_18px_70px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-7 lg:p-6">
            <div className="mb-5">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Create your account
              </h2>
              <p className="mt-2 text-xs text-slate-600 sm:text-sm">
                Fill in the details below to get started.
              </p>
            </div>

            {register.data?.challenge ? (
              <form onSubmit={handleConfirm} className="space-y-4">
                <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
                  Save your recovery phrase somewhere private. You will need it
                  to confirm these three words.
                </p>
                <ol className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
                  {register.data.challenge.recoveryPhrase.map((word, index) => (
                    <li
                      key={`${index}-${word}`}
                      className="rounded-md bg-slate-100 px-3 py-2"
                    >
                      <span className="mr-2 text-slate-500">{index + 1}.</span>
                      {word}
                    </li>
                  ))}
                </ol>
                {register.data.challenge.positions.map((position) => (
                  <label
                    key={position}
                    className="block text-xs font-medium text-slate-700"
                  >
                    Recovery word #{position}
                    <input
                      required
                      value={answers[position] ?? ""}
                      onChange={(event) =>
                        setAnswers((current) => ({
                          ...current,
                          [position]: event.target.value,
                        }))
                      }
                      className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm"
                    />
                  </label>
                ))}
                {confirm.error && (
                  <p role="alert" className="text-sm text-rose-700">
                    {confirm.error.message}
                  </p>
                )}
                <button
                  disabled={confirm.isPending}
                  className="h-11 w-full rounded-xl bg-blue-600 text-sm font-bold text-white disabled:opacity-60"
                >
                  {confirm.isPending ? "Confirming…" : "Confirm recovery words"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {register.error && (
                  <p
                    role="alert"
                    className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700"
                  >
                    {register.error.message}
                  </p>
                )}
                <div>
                  <label htmlFor="fullName" className="sr-only">
                    Full name
                  </label>
                  <div className="relative">
                    <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={120}
                      value={form.fullName}
                      onChange={(event) =>
                        setForm({ ...form, fullName: event.target.value })
                      }
                      placeholder="Full name"
                      className="h-11 w-full rounded-xl border border-white/15 bg-[#FFFFFF]/90 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-600 hover:border-white/25 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="sr-only">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      value={form.email}
                      onChange={(event) =>
                        setForm({ ...form, email: event.target.value })
                      }
                      placeholder="Email address"
                      className="h-11 w-full rounded-xl border border-white/15 bg-[#FFFFFF]/90 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-600 hover:border-white/25 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="sr-only">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      required
                      minLength={12}
                      value={form.password}
                      onChange={(event) =>
                        setForm({ ...form, password: event.target.value })
                      }
                      placeholder="Password"
                      className="h-11 w-full rounded-xl border border-white/15 bg-[#FFFFFF]/90 pl-11 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-600 hover:border-white/25 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-600 transition hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="sr-only">
                    Confirm password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      required
                      minLength={12}
                      value={form.confirmPassword}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          confirmPassword: event.target.value,
                        })
                      }
                      placeholder="Confirm password"
                      aria-invalid={
                        form.confirmPassword.length > 0 && !passwordsMatch
                      }
                      className={`h-11 w-full rounded-xl border bg-[#FFFFFF]/90 pl-11 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-600 focus:ring-2 ${
                        form.confirmPassword.length > 0 && !passwordsMatch
                          ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/15"
                          : "border-white/15 hover:border-white/25 focus:border-blue-600 focus:ring-blue-600/15"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-600 transition hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <p
                    className={`mt-1.5 text-[11px] leading-4 transition-colors ${
                      form.confirmPassword.length === 0
                        ? "text-slate-500"
                        : passwordsMatch
                          ? "text-emerald-400"
                          : "text-rose-400"
                    }`}
                  >
                    {form.confirmPassword.length === 0
                      ? "Use at least 12 characters."
                      : passwordsMatch
                        ? "Passwords match."
                        : "Passwords do not match."}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={register.isPending}
                  className="group mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-5 text-sm font-bold text-slate-900 shadow-[0_6px_22px_rgba(249,115,22,0.2)] transition hover:from-blue-500 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#FFFFFF]"
                >
                  {register.isPending ? "Creating account…" : "Continue"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}

            <div className="mt-5 flex items-center gap-3 text-xs text-slate-600">
              <span className="h-px flex-1 bg-white/10" />
              <span>
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-blue-500 transition hover:text-blue-500"
                >
                  Log in
                </Link>
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>
          </div>
        </section>
      </div>

      {/* Full-width footer divider */}
      <footer className="relative z-10 shrink-0 border-t border-slate-200">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-2 px-4 py-4 text-[10px] text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-12">
          <span>
            © {new Date().getFullYear()} Lumina Trade. All rights reserved.
          </span>
          <span>
            Target returns depend on plan terms and market conditions.
          </span>
        </div>
      </footer>
    </main>
  );
}
