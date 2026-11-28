"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  ShieldCheck,
} from "lucide-react";

import WithdrawalAssetPicker from "./WithdrawalAssetPicker";
import { withdrawalNetworks } from "./withdrawalConfig";
import type {
  WithdrawalAsset,
  WithdrawalConfig,
  WithdrawalRequest,
} from "./withdrawalTypes";

type Props = {
  config: WithdrawalConfig;
  onCancel?: () => void;
  onSubmit?: (request: WithdrawalRequest) => Promise<void> | void;
};

const formatUsd = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const assetNames: Record<WithdrawalAsset, string> = {
  BTC: "Bitcoin",
  ETH: "Ethereum",
  USDT: "Tether",
};

export default function WithdrawalForm({ config, onCancel, onSubmit }: Props) {
  const [step, setStep] = useState<"details" | "review" | "submitted">(
    "details",
  );
  const [fullName, setFullName] = useState(config.fullName);
  const [phone, setPhone] = useState(config.phone);
  const [asset, setAsset] = useState<WithdrawalAsset>("BTC");
  const [network, setNetwork] = useState(withdrawalNetworks.BTC[0]);
  const [amount, setAmount] = useState("");
  const [payoutAddress, setPayoutAddress] = useState("");
  const [error, setError] = useState("");

  const amountValue = Number(amount);
  const networks = withdrawalNetworks[asset];
  const availableBalanceUsd =
    config.balancesUsd?.[asset] ?? config.availableBalanceUsd;

  const amountError = useMemo(() => {
    if (amount.trim() === "") return "";
    if (!Number.isFinite(amountValue) || amountValue <= 0) {
      return "Enter a valid withdrawal amount.";
    }
    if (amountValue > availableBalanceUsd) {
      return "Amount exceeds your available balance.";
    }
    return "";
  }, [amount, amountValue, availableBalanceUsd]);

  const addressIsValid = /^DEMO-[A-Z0-9-]{6,64}$/.test(
    payoutAddress.trim(),
  );
  const validationMessage =
    fullName.trim().length <= 1
      ? "Enter your full name."
      : phone.trim().length <= 5
        ? "Enter a phone number with at least 6 characters."
        : amount.trim() === ""
          ? "Enter a withdrawal amount."
          : amountError
            ? amountError
            : !addressIsValid
              ? "Enter a valid payout destination."
              : !network
                ? "Select a network."
                : "";

  const request: WithdrawalRequest = {
    fullName: fullName.trim(),
    phone: phone.trim(),
    asset,
    network,
    amountUsd: amountValue,
    payoutAddress: payoutAddress.trim(),
  };

  const changeAsset = (nextAsset: WithdrawalAsset) => {
    setAsset(nextAsset);
    setNetwork(withdrawalNetworks[nextAsset][0]);
    setError("");
  };

  const continueToReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (validationMessage) {
      setError(validationMessage);
      return;
    }
    setStep("review");
  };

  const confirmWithdrawal = async () => {
    try {
      await onSubmit?.(request);
      setStep("submitted");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "The withdrawal could not be submitted.",
      );
      setStep("review");
    }
  };

  const reset = () => {
    setStep("details");
    setAmount("");
    setPayoutAddress("");
    setError("");
  };

  const activeStep = step === "details" ? 1 : step === "review" ? 2 : 3;

  return (
    <section className="w-full ">
      <div className="mb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#0645F5]/20 bg-[#0645F5]/10 text-[#3D70FF]">
            <ArrowRight size={19} />
          </span>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-[28px]">
            Withdraw Funds
          </h1>
        </div>
        <p className="mt-1 text-xs text-slate-600">
          Complete your details. You cannot withdraw more than your available
          balance.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#FFFFFF] shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 sm:px-5">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              {step === "details"
                ? "Withdrawal details"
                : step === "review"
                  ? "Review & verification"
                  : "Withdrawal request"}
            </h2>
            <p className="mt-1 text-[10px] text-slate-500">
              {step === "details"
                ? "Enter your payout information"
                : step === "review"
                  ? "Review details and verification"
                  : "Your request has been recorded"}
            </p>
          </div>

          <div
            className="flex items-center gap-1.5"
            aria-label={`Step ${activeStep} of 3`}
          >
            {[1, 2, 3].map((number) => (
              <span
                key={number}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeStep === number
                    ? "w-5 bg-[#0645F5]"
                    : activeStep > number
                      ? "w-2 bg-[#0645F5]/60"
                      : "w-2 bg-white/[0.12]"
                }`}
              />
            ))}
          </div>
        </div>

        {step === "details" && (
          <div className="grid grid-cols-1 gap-3 p-3 sm:p-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.85fr)]">
            <form
              onSubmit={continueToReview}
              noValidate
              className="min-w-0 space-y-3 rounded-xl border border-slate-100 bg-[#FFFFFF] px-3 py-4 sm:px-4"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">
                    Full name
                  </span>
                  <input
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-600 focus:border-[#0645F5]/60"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">
                    Phone
                  </span>
                  <input
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="Phone number"
                    type="tel"
                    autoComplete="tel"
                    required
                    className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-600 focus:border-[#0645F5]/60"
                  />
                </label>
              </div>

              <WithdrawalAssetPicker value={asset} onChange={changeAsset} />

              <label className="block">
                <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Network
                </span>
                <select
                  value={network}
                  onChange={(event) => setNetwork(event.target.value)}
                  className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-900 outline-none transition focus:border-[#0645F5]/60"
                >
                  {networks.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Amount (USD)
                </span>
                <div
                  className={`flex h-10 items-center rounded-xl border bg-[#F8FAFC] px-4 transition focus-within:border-[#0645F5]/60 ${amountError ? "border-rose-400/50" : "border-[#0645F5]/35"}`}
                >
                  <span className="mr-2 text-base text-slate-500">$</span>
                  <input
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    type="number"
                    min="0.01"
                    step="0.01"
                    inputMode="decimal"
                    placeholder="0.00"
                    required
                    className="h-full w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-600"
                  />
                  <button
                    type="button"
                    onClick={() => setAmount(String(availableBalanceUsd))}
                    disabled={availableBalanceUsd <= 0}
                    className="ml-2 whitespace-nowrap text-[9px] font-bold uppercase tracking-wider text-[#0645F5] hover:text-[#3D70FF] disabled:opacity-40"
                  >
                    Max
                  </button>
                </div>
                {amountError && (
                  <p className="mt-2 text-[10px] text-rose-400">
                    {amountError}
                  </p>
                )}
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Payout destination
                </span>
                <input
                  value={payoutAddress}
                  onChange={(event) => setPayoutAddress(event.target.value)}
                  placeholder="Enter payout destination"
                  required
                  maxLength={69}
                  autoComplete="off"
                  spellCheck={false}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-600 focus:border-[#0645F5]/60"
                />
              </label>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onCancel}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700 transition hover:bg-slate-50"
                >
                  <ArrowLeft size={14} /> Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0645F5] text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition hover:bg-[#3D70FF] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Continue <ArrowRight size={14} />
                </button>
              </div>

              <p className="flex items-start gap-2 text-[10px] leading-5 text-slate-500">
                <Info size={13} className="mt-0.5 shrink-0 text-[#0645F5]" />
                Make sure your payout address and selected network are correct.
                Transfers sent to an incompatible address or network may be
                permanently lost.
              </p>
            </form>

            <aside className="flex min-w-0 flex-col gap-3">
              <div className="rounded-2xl border border-[#0645F5]/20 bg-[#FFFFFF] p-3.5">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#3D70FF]">
                  Available balance · {asset}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                  ${formatUsd(availableBalanceUsd)}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Funds currently available to withdraw from your {asset} wallet
                </p>
                <div className="mt-3 h-px bg-white/[0.08]" />
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-600">Requested amount</span>
                  <span className="font-semibold text-slate-900">
                    ${formatUsd(amountValue || 0)}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-600">Remaining balance</span>
                  <span className="font-semibold text-[#3D70FF]">
                    $
                    {formatUsd(
                      Math.max(0, availableBalanceUsd - (amountValue || 0)),
                    )}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                <div className="flex items-center gap-2 text-slate-900">
                  <ShieldCheck size={16} className="text-[#0645F5]" />
                  <h3 className="text-sm font-semibold">Withdrawal security</h3>
                </div>
                <ul className="mt-4 space-y-2 text-[11px] leading-5 text-slate-600">
                  <li className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0645F5]" />
                    Use a wallet address that supports the selected network.
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0645F5]" />
                    Double-check every character before continuing.
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0645F5]" />
                    Your request may be reviewed before processing.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  How it works
                </p>
                <div className="mt-3 space-y-3">
                  {[
                    [
                      "01",
                      "Enter details",
                      "Choose an asset, network and payout address.",
                    ],
                    [
                      "02",
                      "Review request",
                      "Confirm the amount and destination.",
                    ],
                    [
                      "03",
                      "Processing",
                      "Your request is reviewed and processed.",
                    ],
                  ].map(([number, title, description]) => (
                    <div key={number} className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0645F5]/10 text-[10px] font-bold text-[#3D70FF]">
                        {number}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          {title}
                        </p>
                        <p className="mt-1 text-[10px] leading-4 text-slate-500">
                          {description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}

        {step === "review" && (
          <div className="space-y-5 px-5 py-6 sm:px-7 sm:py-7">
            <div className="rounded-xl border border-[#0645F5]/15 bg-[#FFFFFF] p-4">
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Withdrawal amount
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                ${formatUsd(amountValue)}
              </p>
              <p className="mt-1 text-xs text-[#3D70FF]">
                {assetNames[asset]} · {network}
              </p>
            </div>

            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 px-4">
              {[
                ["Full name", fullName],
                ["Phone", phone],
                ["Asset", asset],
                ["Network", network],
                ["Payout address", payoutAddress],
                ["Amount", `$${formatUsd(amountValue)}`],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3.5"
                >
                  <span className="text-[10px] text-slate-500">{label}</span>
                  <span
                    className={`max-w-full break-all text-xs text-slate-700 sm:text-right ${label === "Payout address" ? "font-mono" : ""}`}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-blue-500/15 bg-blue-500/[0.05] p-3 text-[10px] leading-5 text-slate-600">
              <ShieldCheck
                size={14}
                className="mt-0.5 shrink-0 text-blue-400"
              />
              Review the payout address carefully. Submitting this request does
              not guarantee approval; withdrawals may require verification.
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setStep("details")}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700 transition hover:bg-slate-50"
              >
                <ArrowLeft size={14} /> Edit details
              </button>
              <button
                type="button"
                onClick={confirmWithdrawal}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0645F5] text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition hover:bg-[#3D70FF]"
              >
                Submit withdrawal <CheckCircle2 size={14} />
              </button>
            </div>
          </div>
        )}

        {step === "submitted" && (
          <div className="flex flex-col items-center px-6 py-12 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
              <CheckCircle2 size={27} />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              Request submitted
            </h3>
            <p className="mt-2 max-w-sm text-xs leading-5 text-slate-600">
              Your withdrawal request has been passed to the screen's submit
              handler. Connect it to your backend to create and track a real
              withdrawal.
            </p>
            <div className="mt-5 w-full max-w-md rounded-xl border border-slate-200 bg-[#FFFFFF] p-4 text-left">
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                Requested amount
              </p>
              <p className="mt-1 text-xl font-bold text-slate-900">
                ${formatUsd(amountValue)}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {asset} · {network}
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="mt-6 h-11 rounded-xl bg-[#0645F5] px-6 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#3D70FF]"
            >
              Make another withdrawal
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
