"use client";

import { BadgeCheck, UserRound } from "lucide-react";
import type { ExpertTrader } from "@/features/expert-traders/types";
import { cleanDisplayName } from "@/shared/utils/display";

export default function ExpertTraderCard({
  trader,
  isFollowing,
  onFollow,
}: {
  trader: ExpertTrader;
  isFollowing: boolean;
  onFollow: () => void;
}) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <UserRound size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
            {cleanDisplayName(trader.name)}
            <BadgeCheck size={14} className="text-blue-600" />
          </h2>
          <p className="mt-1 text-xs text-slate-500">{trader.specialization}</p>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
          Active
        </span>
      </div>
      <p className="mt-5 flex-1 text-sm leading-6 text-slate-600">
        {trader.description}
      </p>
      <button
        type="button"
        onClick={onFollow}
        className="mt-5 h-10 rounded-lg border border-blue-200 text-xs font-semibold text-blue-700 hover:bg-blue-50"
      >
        {isFollowing ? "Unfollow trader" : "Follow trader"}
      </button>
    </article>
  );
}
