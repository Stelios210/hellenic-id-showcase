import { Link } from "@tanstack/react-router";
import portrait from "@/assets/portrait.jpg";
import { WalletPattern } from "./WalletPattern";
import { cn } from "@/lib/utils";
import type { WalletDocument } from "@/lib/documents";

export function DocumentTile({ doc }: { doc: WalletDocument }) {
  return <Link to="/eggrafo/$id" params={{ id: doc.id }} className="wallet-document-tile" aria-label={doc.label}>
    <div className={cn("wallet-tile-top", doc.tone === "id" ? "wallet-tile-top-id" : "bg-wallet-licence")}>
      <WalletPattern />
      <svg viewBox="0 0 100 110" className="wallet-emblem" aria-hidden="true">
        <path d="M50 4 92 16v38c0 26-18 44-42 52C26 98 8 80 8 54V16z" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M42 22h16v22h22v16H58v22H42V60H20V44h22z" fill="currentColor" />
        <path d="M22 70h20M58 70h20M22 78h20M58 78h20M22 30h20M58 30h20M22 37h20M58 37h20" stroke="currentColor" strokeWidth="3" />
      </svg>
      <span className="relative text-[17px]">{doc.title}</span>
    </div>
    <div className="wallet-tile-bottom">
      <span className="block font-promo-mono text-[23px] font-bold">{doc.primaryValue}</span>
      <span className="mt-1 block text-[12px] text-wallet-muted">{doc.secondaryLabel} {doc.secondaryValue}</span>
    </div>
    <img src={portrait} alt="Ενδεικτική φωτογραφία" className="wallet-tile-portrait" />
  </Link>;
}
