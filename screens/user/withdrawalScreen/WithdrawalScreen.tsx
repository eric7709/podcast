"use client";

import WithdrawalForm from "./WithdrawalForm";
import { initialWithdrawalConfig } from "./withdrawalConfig";
import type { WithdrawalConfig, WithdrawalRequest } from "./withdrawalTypes";
import { useCreateWithdrawal } from "@/features/withdrawals/hooks";
import { useWallets } from "@/features/wallets/hooks";
import { useAuthStore } from "@/features/auth/store";

type Props = {
  config?: Partial<WithdrawalConfig>;
  onCancel?: () => void;
  onSubmit?: (request: WithdrawalRequest) => void;
};

export default function WithdrawalScreen({
  config,
  onCancel,
  onSubmit,
}: Props) {
  const createWithdrawal = useCreateWithdrawal();
  const wallets = useWallets();
  const user = useAuthStore((state) => state.user);
  const balancesUsd = Object.fromEntries(
    (wallets.data ?? []).map((wallet) => [
      wallet.asset,
      Number(wallet.availableUsdDemo),
    ]),
  );
  const availableBalanceUsd = Number(balancesUsd.BTC ?? 0);
  const submit = async (request: WithdrawalRequest) => {
    await createWithdrawal.mutateAsync({
      asset: request.asset,
      amountUSD: request.amountUsd.toFixed(2),
      fullName: request.fullName,
      phoneNumber: request.phone,
      network: request.network as
        "Bitcoin Native" | "Ethereum (ERC20)" | "TRON (TRC20)",
      destination: request.payoutAddress,
    });
    onSubmit?.(request);
  };
  return (
    <main className="w-full">
      {createWithdrawal.error && (
        <p
          role="alert"
          className="mb-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-700"
        >
          {createWithdrawal.error.message}
        </p>
      )}
      <WithdrawalForm
        config={{
          ...initialWithdrawalConfig,
          fullName: user?.fullName ?? "",
          phone: user?.phoneNumber ?? "",
          ...config,
          availableBalanceUsd,
          balancesUsd,
        }}
        onCancel={onCancel}
        onSubmit={submit}
      />
    </main>
  );
}
