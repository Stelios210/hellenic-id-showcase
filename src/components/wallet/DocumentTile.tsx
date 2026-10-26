import { Link } from "@tanstack/react-router";
import portrait from "@/assets/portrait.jpg";
import { WalletPattern } from "./WalletPattern";
import { cn } from "@/lib/utils";
import type { WalletDocument } from "@/lib/documents";

export function DocumentTile({ doc }: { doc: WalletDocument }) {
  return <Link to="/eggrafo/$id" params={{ id: doc.id }} className="wallet-document-tile" aria-label={doc.label}>
    <div className={cn("wallet-tile-top", doc.tone === "id" ? "bg-wallet-id" : "bg-wallet-licence")}>
      <WalletPattern /><span className="relative text-[17px]">{doc.title}</span>
    </div>
    <div className="wallet-tile-bottom">
      <span className="block font-promo-mono text-[23px] font-bold">{doc.primaryValue}</span>
      <span className="mt-1 block text-[12px] text-wallet-muted">{doc.secondaryLabel} {doc.secondaryValue}</span>
    </div>
    <img src={portrait} alt="Ενδεικτική φωτογραφία" className="wallet-tile-portrait" />
  </Link>;
}
