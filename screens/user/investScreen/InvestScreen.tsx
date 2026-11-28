"use client";

import { useState } from "react";
import { CalendarDays, Info, Sparkles } from "lucide-react";
import { useInvestmentPlans } from "@/features/investment-plans/hooks";
import { useCreateInvestment, useInvestments } from "@/features/investments/hooks";
import type { InvestmentPlan } from "@/features/investment-plans/types";
import type { Asset } from "@/features/wallets/types";
import LoadingIndicator from "@/shared/ui/LoadingIndicator";
import { cleanDisplayName } from "@/shared/utils/display";

export default function InvestScreen() {
  const [page, setPage] = useState(1);
  const [investmentPage, setInvestmentPage] = useState(1);
  const plans = useInvestmentPlans(page);
  const investments = useInvestments({ page: investmentPage });
  const createInvestment = useCreateInvestment();
  const [asset, setAsset] = useState<Asset>("BTC");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const invest = async (plan: InvestmentPlan) => {
    setMessage("");
    try {
      const result = await createInvestment.mutateAsync({
        targetId: plan._id,
        asset,
        amount,
      });
      setMessage(`Investment opened in ${cleanDisplayName(result.targetName)}.`);
      setAmount("");
    } catch {
      // Mutation error is shown below.
    }
  };

  return (
    <main className="mx-auto w-full space-y-6">
      <header className="rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-white px-6 py-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-blue-700">
          <Sparkles size={12} /> Investment plans
        </span>
        <h1 className="mt-4 text-3xl font-semibold text-slate-900">
          Choose an allocation plan
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
          Review plan terms and open a simulated investment using an available
          wallet asset.
        </p>
      </header>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-600">
              Your portfolio
            </p>
            <h2 className="mt-1 text-base font-semibold text-slate-900">
              My investments
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {investments.data?.pagination.total ?? 0} total investments
            </p>
          </div>
        </div>

        {investments.isPending ? (
          <div className="p-4">
            <LoadingIndicator label="Loading your investments…" />
          </div>
        ) : investments.error ? (
          <p role="alert" className="m-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
            {investments.error.message}
          </p>
        ) : investments.data?.data.length ? (
          <div className="divide-y divide-slate-100">
            {investments.data.data.map((investment) => (
              <article
                key={investment._id}
                className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate text-sm font-semibold text-slate-900">
                      {cleanDisplayName(investment.targetName)}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[9px] font-bold capitalize ${
                        investment.status === "active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {investment.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Opened {new Date(investment.createdAt).toLocaleDateString()} · {investment.targetSnapshot.durationDays} days
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[10px] text-slate-400">
                    <CalendarDays size={12} /> Matures {new Date(investment.maturityDate).toLocaleDateString()}
                    {investment.closedAt && ` · Closed ${new Date(investment.closedAt).toLocaleDateString()}`}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-bold tabular-nums text-slate-900">
                  {investment.amount} {investment.asset}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="px-4 py-9 text-center">
            <p className="text-sm font-semibold text-slate-800">No investments yet</p>
            <p className="mt-1 text-xs text-slate-500">
              Investments you open from the plans below will appear here.
            </p>
          </div>
        )}

        {investments.data?.pagination && investments.data.pagination.totalPages > 1 && (
          <footer className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
            <p className="text-xs text-slate-500">
              Page {investments.data.pagination.page} of {investments.data.pagination.totalPages}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={!investments.data.pagination.hasPreviousPage}
                onClick={() => setInvestmentPage((current) => current - 1)}
                className="h-8 rounded-lg border border-slate-200 px-3 text-xs disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={!investments.data.pagination.hasNextPage}
                onClick={() => setInvestmentPage((current) => current + 1)}
                className="h-8 rounded-lg border border-slate-200 px-3 text-xs disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </footer>
        )}
      </section>

      <section className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <label className="text-xs font-medium text-slate-700">
          Wallet asset
          <select
            value={asset}
            onChange={(event) => setAsset(event.target.value as Asset)}
            className="mt-1 block h-10 rounded-lg border border-slate-200 bg-white px-3"
          >
            <option>BTC</option>
            <option>ETH</option>
            <option>USDT</option>
          </select>
        </label>
        <label className="min-w-48 flex-1 text-xs font-medium text-slate-700">
          Amount in {asset}
          <input
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            type="number"
            min="0.00000001"
            step="any"
            className="mt-1 block h-10 w-full rounded-lg border border-slate-200 px-3"
            placeholder="0.001"
          />
        </label>
        <p className="flex basis-full items-start gap-2 text-[11px] text-slate-500">
          <Info size={13} className="mt-0.5" />
          The API accepts the amount in native asset units. Plan limits are
          displayed in USD cents as supplied by the API.
        </p>
      </section>
      {message && (
        <p
          role="status"
          className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800"
        >
          {message}
        </p>
      )}
      {createInvestment.error && (
        <p
          role="alert"
          className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700"
        >
          {cleanDisplayName(createInvestment.error.message)}
        </p>
      )}
      {plans.error && (
        <p
          role="alert"
          className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700"
        >
          {plans.error.message}
        </p>
      )}
      {plans.isPending ? (
        <LoadingIndicator label="Loading investment plans…" />
      ) : null}
      <section
        className="grid gap-4 md:grid-cols-2"
        aria-label="Available investment plans"
      >
        {(plans.data?.data ?? []).map((plan) => (
          <article
            key={plan._id}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-semibold text-slate-900">
                {cleanDisplayName(plan.name)}
              </h2>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
                Active
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {plan.description}
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-slate-500">Duration</dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  {plan.durationDays} days
                </dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-slate-500">USD range</dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  ${(plan.minUsdCents / 100).toFixed(2)}–$
                  {(plan.maxUsdCents / 100).toFixed(2)}
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-slate-600">
              Market: {plan.market} · Assets: {plan.assets.join(", ")}
            </p>
            <button
              disabled={
                !amount || Number(amount) <= 0 || createInvestment.isPending
              }
              onClick={() => void invest(plan)}
              className="mt-5 h-10 rounded-lg bg-blue-600 text-xs font-semibold text-white disabled:opacity-50"
            >
              {createInvestment.isPending
                ? "Opening…"
                : `Invest ${amount || ""} ${asset}`}
            </button>
          </article>
        ))}
      </section>
      {plans.data?.pagination && (
        <footer className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
          <p className="text-xs text-slate-500">
            Page {plans.data.pagination.page} of{" "}
            {plans.data.pagination.totalPages}
          </p>
          <div className="flex gap-2">
            <button
              disabled={!plans.data.pagination.hasPreviousPage}
              onClick={() => setPage((current) => current - 1)}
              className="h-8 rounded-lg border border-slate-200 px-3 text-xs disabled:opacity-40"
            >
              Previous
            </button>
            <button
              disabled={!plans.data.pagination.hasNextPage}
              onClick={() => setPage((current) => current + 1)}
              className="h-8 rounded-lg border border-slate-200 px-3 text-xs disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </footer>
      )}
      {!plans.isPending && !plans.error && !plans.data?.data.length && (
        <p className="rounded-xl border border-dashed border-slate-200 p-10 text-center text-sm text-slate-500">
          There are no active investment plans.
        </p>
      )}
    </main>
  );
}
