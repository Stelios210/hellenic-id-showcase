import { Link } from "@tanstack/react-router";
import { Car, ChevronRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { WalletDocument } from "@/lib/documents";

export function DocumentTile({ doc }: { doc: WalletDocument }) {
  const Icon = doc.tone === "id" ? ShieldCheck : Car;
  return (
    <Link
      to="/eggrafo/$id"
      params={{ id: doc.id }}
      className="relative block overflow-hidden rounded-[26px] p-[22px] shadow-promo-card transition-transform active:scale-[0.99]"
    >
      <span
        aria-hidden
        className={cn("absolute inset-0", doc.tone === "id" ? "bg-wallet-id" : "bg-wallet-licence")}
      />
      <span aria-hidden className="promo-halftone opacity-25" />

      <span className="relative flex items-center gap-3">
        <span className="grid h-[38px] w-[38px] place-items-center rounded-[12px] bg-promo-ink/20">
          <Icon className="h-[20px] w-[20px]" />
        </span>
        <span className="text-[14px] font-medium uppercase tracking-[0.12em]">{doc.label}</span>
        <ChevronRight className="ml-auto h-[22px] w-[22px] opacity-70" />
      </span>

      <span className="relative mt-[20px] block font-promo-mono text-[30px] font-bold tracking-wider">
        {doc.primaryValue}
      </span>
      <span className="relative mt-[10px] flex items-baseline gap-[10px] text-[15px]">
        <span className="text-promo-ink">{doc.secondaryLabel}</span>
        <span className="font-semibold">{doc.secondaryValue}</span>
      </span>
    </Link>
  );
}
