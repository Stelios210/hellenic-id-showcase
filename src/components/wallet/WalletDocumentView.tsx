import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Copy, Eye, EyeOff, FileText, MoreVertical, QrCode, ScanLine, Wallet } from "lucide-react";
import { toast } from "sonner";
import portrait from "@/assets/portrait.jpg";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { WalletPattern } from "./WalletPattern";
import type { WalletDocument } from "@/lib/documents";
import { cn } from "@/lib/utils";

export function WalletDocumentView({ doc }: { doc: WalletDocument }) {
  const [hidden, setHidden] = useState(false);
  const [walletInfo, setWalletInfo] = useState(false);
  async function copyNumber() {
    try { await navigator.clipboard.writeText(doc.primaryValue); toast.success("Ο αριθμός αντιγράφηκε"); }
    catch { toast.error("Η αντιγραφή δεν ήταν δυνατή"); }
  }
  return <>
    <div className={cn("wallet-document-header", doc.tone === "id" ? "bg-wallet-id" : "bg-wallet-licence")}>
      <div className="flex h-16 items-center justify-between gap-2 px-3">
        <Button asChild variant="ghost" size="icon" className="wallet-icon"><Link to="/" aria-label="Επιστροφή στο πορτοφόλι"><ArrowLeft /></Link></Button>
        <h1 className="text-[17px] font-normal">{doc.title}</h1>
        <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="wallet-icon" aria-label="Επιλογές εγγράφου"><MoreVertical /></Button></DropdownMenuTrigger><DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={copyNumber}><Copy />Αντιγραφή αριθμού</DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setHidden(!hidden)}>{hidden ? <Eye /> : <EyeOff />}{hidden ? "Εμφάνιση στοιχείων" : "Απόκρυψη στοιχείων"}</DropdownMenuItem>
        </DropdownMenuContent></DropdownMenu>
      </div>
      <div className={cn("wallet-document-summary", hidden && "blur-xl select-none")}>
        <div className="min-w-0 pr-3">
          <div className="text-[13px] text-wallet-ink/80">{doc.primaryLabel}</div>
          <div className="mt-1 whitespace-nowrap font-promo-mono text-[24px] font-bold">{doc.primaryValue}</div>
          <div className="mt-3 text-[13px] text-wallet-ink/80">{doc.secondaryLabel}</div>
          <div className="font-promo-mono text-[17px]">{doc.secondaryValue}</div>
        </div>
        <img src={portrait} alt="Ενδεικτική φωτογραφία" className="wallet-document-portrait" />
      </div>
    </div>
    <div className="relative px-6 pt-12">
      <WalletPattern />
      <div className="relative">
        <div className="grid grid-cols-3 gap-3">
          <Button className="wallet-apple-button" onClick={() => setWalletInfo(true)}><Wallet /><span>Προσθήκη στο<br/><b>Wallet</b></span></Button>
          <Button asChild className="wallet-paper-button"><Link to="/qr/$id" params={{id:doc.id}}><ScanLine /><span>Quick Scan</span></Link></Button>
          <Button className="wallet-paper-button" onClick={() => toast.info("Η αντιγραφή PDF δεν είναι διαθέσιμη στην επίδειξη.")}>
            <span className="relative inline-flex"><span className="absolute -top-2 -left-2 text-[8px] font-bold uppercase leading-none">pdf</span><FileText /></span>
            <span>Αντιγραφή<br/><b>PDF</b></span>
          </Button>
        </div>
        <Button asChild className="wallet-paper-button mt-3 w-full"><Link to="/qr/$id" params={{id:doc.id}}><QrCode /><span>Προβολή <b>QR κωδικού</b></span></Link></Button>
        {hidden && <Button className="wallet-paper-button mt-4 w-full" onClick={() => setHidden(false)}><Eye />Εμφάνιση στοιχείων</Button>}
        <dl className={cn("mt-5", hidden && "blur-xl select-none")}>
          {doc.fields.map(field => <div key={field.label} className="wallet-field"><dt>{field.label}</dt><dd>{field.value}</dd></div>)}
        </dl>
        <p className="mt-6 text-[12px] text-wallet-label">Ενδεικτικό έγγραφο · Δεν ισχύει για ταυτοποίηση.</p>
      </div>
    </div>
    <Dialog open={walletInfo} onOpenChange={setWalletInfo}><DialogContent><DialogTitle>Προσθήκη στο Wallet</DialogTitle><DialogDescription>Τα ενδεικτικά έγγραφα δεν μπορούν να προστεθούν ως επίσημα έγγραφα σε άλλο πορτοφόλι.</DialogDescription></DialogContent></Dialog>
  </>;
}
