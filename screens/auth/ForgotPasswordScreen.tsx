"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useConfirmRegistration,
  useRecoverAccount,
} from "@/features/auth/hooks";
import type { ConfirmInput } from "@/features/auth/types";
import { homeForRole } from "@/features/auth/utils";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const recover = useRecoverAccount();
  const confirm = useConfirmRegistration();
  const [form, setForm] = useState({
    email: "",
    phrase: "",
    password: "",
    confirmPassword: "",
  });
  const [answers, setAnswers] = useState<Record<number, string>>({});

  async function submitRecovery(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await recover.mutateAsync(form);
    } catch {
      // The API error is displayed in the form.
    }
  }

  async function submitChallenge(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const challenge = recover.data?.challenge;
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
      // Challenge errors are displayed below.
    }
  }

  const challenge = recover.data?.challenge;
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 py-10">
      <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-blue-600">
          Account recovery
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">
          Recover your account
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Use your saved recovery phrase to set a new password. Your existing
          sessions will be revoked.
        </p>
        {challenge ? (
          <form onSubmit={submitChallenge} className="mt-5 space-y-4">
            <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
              Enter the three requested words from your recovery phrase to
              confirm the reset.
            </p>
            {challenge.positions.map((position) => (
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
              className="h-11 w-full rounded-lg bg-blue-600 text-sm font-semibold text-white disabled:opacity-50"
            >
              {confirm.isPending ? "Confirming…" : "Confirm recovery"}
            </button>
          </form>
        ) : (
          <form onSubmit={submitRecovery} className="mt-5 space-y-4">
            {(["email", "phrase", "password", "confirmPassword"] as const).map(
              (name) => (
                <label
                  key={name}
                  className="block text-xs font-medium capitalize text-slate-700"
                >
                  {name === "phrase"
                    ? "Recovery phrase (all 12 words)"
                    : name === "confirmPassword"
                      ? "Confirm new password"
                      : name}
                  <input
                    required
                    type={
                      name === "password" || name === "confirmPassword"
                        ? "password"
                        : name === "email"
                          ? "email"
                          : "text"
                    }
                    minLength={
                      name === "password" || name === "confirmPassword"
                        ? 12
                        : name === "phrase"
                          ? 12
                          : undefined
                    }
                    maxLength={
                      name === "password" || name === "confirmPassword"
                        ? 128
                        : name === "phrase"
                          ? 600
                          : undefined
                    }
                    value={form[name]}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        [name]: event.target.value,
                      }))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm"
                  />
                </label>
              ),
            )}
            {form.confirmPassword && form.password !== form.confirmPassword && (
              <p className="text-sm text-rose-700">Passwords do not match.</p>
            )}
            {recover.error && (
              <p role="alert" className="text-sm text-rose-700">
                {recover.error.message}
              </p>
            )}
            <button
              disabled={
                recover.isPending || form.password !== form.confirmPassword
              }
              className="h-11 w-full rounded-lg bg-blue-600 text-sm font-semibold text-white disabled:opacity-50"
            >
              {recover.isPending ? "Checking recovery phrase…" : "Continue"}
            </button>
          </form>
        )}
        <p className="mt-5 text-center text-xs text-slate-500">
          <Link href="/login" className="font-semibold text-blue-700">
            Back to login
          </Link>
        </p>
      </section>
    </main>
  );
}
