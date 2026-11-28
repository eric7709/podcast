"use client";

import { useState } from "react";
import { CalendarDays, Copy } from "lucide-react";
import { useExpertTraders } from "@/features/expert-traders/hooks";
import { useCopyTrades, useStartCopyTrade } from "@/features/copy-trading/hooks";
import type { Asset } from "@/features/wallets/types";
import LoadingIndicator from "@/shared/ui/LoadingIndicator";
import { cleanDisplayName } from "@/shared/utils/display";

export default function CopyTradeScreen() {
  const [page, setPage] = useState(1);
  const [copiesPage, setCopiesPage] = useState(1);
  const traders = useExpertTraders(page);
  const copies = useCopyTrades(copiesPage);
  const startCopy = useStartCopyTrade();
  const [amount, setAmount] = useState("");
  const [asset, setAsset] = useState<Asset>("BTC");
  const [message, setMessage] = useState("");
  async function copy(targetId: string) {
    setMessage("");
    try {
      const record = await startCopy.mutateAsync({ targetId, asset, amount });
      setMessage(`Copy allocation started for ${cleanDisplayName(record.targetName)}.`);
      setAmount("");
    } catch {
      // Mutation errors are shown below.
    }
  }
  return (
    <main className="mx-auto w-full space-y-6">
      <header>
        <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-blue-600">
          Simulation
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">
          Copy trading
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Choose an active trader and allocate an amount from a wallet asset.
        </p>
      </header>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-4 py-4 sm:px-5">
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-600">
            Your portfolio
          </p>
          <h2 className="mt-1 text-base font-semibold text-slate-900">
            Who you’re copying
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {copies.data?.pagination.total ?? 0} copy allocations
          </p>
        </div>
        {copies.isPending ? (
          <div className="p-4"><LoadingIndicator label="Loading your copy trades…" /></div>
        ) : copies.error ? (
          <p role="alert" className="m-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
            {copies.error.message}
          </p>
        ) : copies.data?.data.length ? (
          <div className="divide-y divide-slate-100">
            {copies.data.data.map((copyTrade) => (
              <article
                key={copyTrade._id}
                className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                    <Copy size={17} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate text-sm font-semibold text-slate-900">
                        {cleanDisplayName(copyTrade.targetName || copyTrade.targetSnapshot.name)}
                      </h3>
                      <span className={`rounded-full px-2.5 py-1 text-[9px] font-bold capitalize ${copyTrade.status === "active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                        {copyTrade.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      {copyTrade.targetSnapshot.specialization}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[10px] text-slate-400">
                      <CalendarDays size={12} /> Started {new Date(copyTrade.createdAt).toLocaleDateString()}
                      {copyTrade.closedAt && ` · Stopped ${new Date(copyTrade.closedAt).toLocaleDateString()}`}
                    </p>
                  </div>
                </div>
                <p className="shrink-0 text-sm font-bold tabular-nums text-slate-900">
                  {copyTrade.amount} {copyTrade.asset}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="px-4 py-9 text-center">
            <p className="text-sm font-semibold text-slate-800">You aren’t copying any traders yet</p>
            <p className="mt-1 text-xs text-slate-500">
              Start a copy allocation below and the trader will appear here.
            </p>
          </div>
        )}
        {copies.data?.pagination && copies.data.pagination.totalPages > 1 && (
          <footer className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
            <p className="text-xs text-slate-500">Page {copies.data.pagination.page} of {copies.data.pagination.totalPages}</p>
            <div className="flex gap-2">
              <button type="button" disabled={!copies.data.pagination.hasPreviousPage} onClick={() => setCopiesPage((current) => current - 1)} className="h-8 rounded-lg border border-slate-200 px-3 text-xs disabled:opacity-40">Previous</button>
              <button type="button" disabled={!copies.data.pagination.hasNextPage} onClick={() => setCopiesPage((current) => current + 1)} className="h-8 rounded-lg border border-slate-200 px-3 text-xs disabled:opacity-40">Next</button>
            </div>
          </footer>
        )}
      </section>

      <section className="flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <label className="text-xs font-medium text-slate-700">
          Asset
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
            type="number"
            min="0.00000001"
            step="any"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="0.001"
            className="mt-1 block h-10 w-full rounded-lg border border-slate-200 px-3"
          />
        </label>
      </section>
      {traders.data?.pagination && (
        <footer className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
          <p className="text-xs text-slate-500">
            Page {traders.data.pagination.page} of{" "}
            {traders.data.pagination.totalPages}
          </p>
          <div className="flex gap-2">
            <button
              disabled={!traders.data.pagination.hasPreviousPage}
              onClick={() => setPage((current) => current - 1)}
              className="h-8 rounded-lg border border-slate-200 px-3 text-xs disabled:opacity-40"
            >
              Previous
            </button>
            <button
              disabled={!traders.data.pagination.hasNextPage}
              onClick={() => setPage((current) => current + 1)}
              className="h-8 rounded-lg border border-slate-200 px-3 text-xs disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </footer>
      )}
      {message && (
        <p
          role="status"
          className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800"
        >
          {message}
        </p>
      )}
      {startCopy.error && (
        <p
          role="alert"
          className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700"
        >
          {startCopy.error.message}
        </p>
      )}
      {traders.error && (
        <p
          role="alert"
          className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700"
        >
          {traders.error.message}
        </p>
      )}
      {traders.isPending && <LoadingIndicator label="Loading traders…" />}
      <section
        className="grid gap-4 md:grid-cols-2"
        aria-label="Available copy traders"
      >
        {(traders.data?.data ?? []).map((trader) => (
          <article
            key={trader._id}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <h2 className="font-semibold text-slate-900">{cleanDisplayName(trader.name)}</h2>
            <p className="mt-1 text-xs text-blue-700">
              {trader.specialization}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {trader.description}
            </p>
            <button
              disabled={!amount || Number(amount) <= 0 || startCopy.isPending}
              onClick={() => void copy(trader._id)}
              className="mt-5 h-10 w-full rounded-lg bg-blue-600 text-xs font-semibold text-white disabled:opacity-50"
            >
              {startCopy.isPending
                ? "Starting…"
                : `Copy with ${amount || ""} ${asset}`}
            </button>
          </article>
        ))}
      </section>
      {!traders.isPending && !traders.error && !traders.data?.data.length && (
        <p className="rounded-xl border border-dashed border-slate-200 p-10 text-center text-sm text-slate-500">
          No active traders are available.
        </p>
      )}
      <p className="text-xs text-slate-500">
        The backend accepts asset amounts in native units. Allocation is
        simulated and does not place trades.
      </p>
    </main>
  );
}
