"use client";

import { CreditCard, LockKeyhole, Plus, Settings2 } from "lucide-react";
import PersonalInfoForm from "./PersonalInfoForm";
import PasswordChangeForm from "./PasswordChangeForm";

export default function SettingsScreen() {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-6">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
          <Settings2 size={18} />
        </span>
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Account settings
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            Update the profile and password fields supported by the account API.
          </p>
        </div>
      </header>
      <PersonalInfoForm />
      <PasswordChangeForm />
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#0645F5]">
              Payment methods
            </p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              Card details
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Cards connected to your account will appear here.
            </p>
          </div>
          <button
            type="button"
            disabled
            title="Card management is not available from the account API yet."
            className="inline-flex h-9 w-fit cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-[#0645F5] px-3 text-xs font-semibold text-white opacity-50"
          >
            <Plus size={14} /> Add card
          </button>
        </div>
        <div className="mt-5 flex flex-col items-start gap-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-[#0645F5]">
            <CreditCard size={19} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800">
              No card details saved
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Card management is not available in the account API yet. Card
              numbers and security codes are not collected or stored here.
            </p>
          </div>
          <LockKeyhole
            size={16}
            aria-label="Card details are not being collected"
            className="hidden shrink-0 text-slate-400 sm:ml-auto sm:block"
          />
        </div>
      </section>
      <p className="text-xs text-slate-500">
        Email updates are not available because the account API does not provide
        an update endpoint.
      </p>
    </main>
  );
}
