import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowLeft, Images, Menu, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AppFrame({ children, className = "", showBack = false, wide = false, document = false }: {children: ReactNode; className?: string; showBack?: boolean; wide?: boolean; document?: boolean}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-wallet-background font-promo text-wallet-ink">
      <div className={cn("wallet-shell mx-auto min-h-screen w-full", wide ? "max-w-[980px]" : "max-w-[520px]")}>
        <div className="wallet-demo">ΑΝΕΠΙΣΗΜΗ ΕΠΙΔΕΙΞΗ · ΕΝΔΕΙΚΤΙΚΑ ΕΓΓΡΑΦΑ</div>
        {!document && <header className="flex h-16 items-center gap-3 px-4">
          {showBack ? <Button asChild variant="ghost" size="icon" className="wallet-icon"><Link to="/" aria-label="Επιστροφή στο πορτοφόλι"><ArrowLeft /></Link></Button> : <Button variant="ghost" size="icon" className="wallet-icon" aria-label="Μενού" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Menu /></Button>}
          <Link to="/" className="wallet-wordmark" aria-label="Πορτοφόλι επίδειξης">gov<span>.gr</span><small> Wallet</small></Link>
          <span className="ml-auto text-[11px] text-wallet-label">Επίδειξη</span>
          <Button asChild variant="ghost" size="icon" className="wallet-icon"><Link to="/promo" aria-label="Προβολή διαφημιστικής εικόνας"><Images /></Link></Button>
        </header>}
        {menuOpen && <nav className="border-y border-wallet-line px-4 py-3" aria-label="Μενού πορτοφολιού">
          <Button asChild variant="ghost" className="wallet-menu-link"><Link to="/"><Wallet />Πορτοφόλι</Link></Button>
          <Button asChild variant="ghost" className="wallet-menu-link"><Link to="/promo"><Images />Προβολή</Link></Button>
          <p className="px-3 py-2 text-[12px] text-wallet-label">Δεν συνδέεται με το gov.gr. Δεν εκδίδει επίσημα έγγραφα.</p>
        </nav>}
        <main className={cn("w-full pb-10", className)}>{children}</main>
      </div>
    </div>
  );
}
