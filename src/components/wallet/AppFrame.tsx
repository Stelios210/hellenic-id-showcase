import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowLeft, Images, Mail, Menu, Wallet } from "lucide-react";

function BotBubble() {
  return <svg viewBox="0 0 40 40" className="wallet-bot" aria-hidden="true">
    <path d="M20 3a16 16 0 0 1 0 32H8l-4 4v-9A16 16 0 0 1 20 3z" className="wallet-bot-bubble" />
    <rect x="9" y="12" width="22" height="16" rx="7" className="wallet-bot-head" />
    <rect x="12" y="16" width="16" height="8" rx="4" className="wallet-bot-face" />
    <circle cx="16.5" cy="20" r="1.8" className="wallet-bot-eye" /><circle cx="23.5" cy="20" r="1.8" className="wallet-bot-eye" />
    <rect x="19" y="7" width="2" height="5" className="wallet-bot-head" /><circle cx="20" cy="7" r="2" className="wallet-bot-head" />
  </svg>;
}
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AppFrame({ children, className = "", showBack = false, wide = false, document = false }: {children: ReactNode; className?: string; showBack?: boolean; wide?: boolean; document?: boolean}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="wallet-dotted min-h-screen bg-wallet-background font-promo text-wallet-ink">
      <div className={cn("wallet-shell mx-auto min-h-screen w-full", wide ? "max-w-[980px]" : "max-w-[520px]")}>
        {!document && <header className="flex h-16 items-center gap-3 px-4">
          {showBack ? <Button asChild variant="ghost" size="icon" className="wallet-icon"><Link to="/" aria-label="Επιστροφή στο πορτοφόλι"><ArrowLeft /></Link></Button> : <Button variant="ghost" size="icon" className="wallet-icon" aria-label="Μενού" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Menu /></Button>}
          <Link to="/" className="wallet-wordmark" aria-label="Πορτοφόλι επίδειξης">gov<span>.gr</span></Link>
          <span className="wallet-maigov ml-auto"><BotBubble /><span>m<b>Ai</b>gov</span></span>
          <Button asChild variant="ghost" size="icon" className="wallet-inbox"><Link to="/promo" aria-label="Εισερχόμενα"><Mail /></Link></Button>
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
