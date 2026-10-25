import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowLeft, Home, Images, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function AppFrame({
  children,
  className = "",
  showBack = false,
  wide = false,
}: {
  children: ReactNode;
  className?: string;
  showBack?: boolean;
  wide?: boolean;
}) {
  return (
    <div className="min-h-screen bg-promo-stage font-promo text-promo-ink">
      <header className="mx-auto flex w-full max-w-[520px] items-center gap-3 px-5 pb-2 pt-6">
        {showBack ? (
          <Link
            to="/"
            className="grid h-[42px] w-[42px] place-items-center rounded-[13px] bg-wallet-surface text-promo-ink"
            aria-label="Επιστροφή στο πορτοφόλι"
          >
            <ArrowLeft className="h-[20px] w-[20px]" />
          </Link>
        ) : (
          <span className="grid h-[42px] w-[42px] place-items-center rounded-[13px] bg-promo-id/25">
            <ShieldCheck className="h-[22px] w-[22px]" />
          </span>
        )}
        <div className="leading-tight">
          <div className="text-[19px] font-medium tracking-wide">Ψηφιακό Πορτοφόλι</div>
          <div className="text-[13px] text-promo-label">έκδοση επίδειξης</div>
        </div>
      </header>

      <main
        className={cn("mx-auto w-full px-5 pb-32", wide ? "max-w-[980px]" : "max-w-[520px]", className)}
      >
        {children}
      </main>

      <nav className="fixed inset-x-0 bottom-0 border-t border-wallet-line bg-wallet-surface-2/95 backdrop-blur">
        <div
          className={cn(
            "mx-auto flex w-full items-stretch justify-around py-1",
            wide ? "max-w-[980px]" : "max-w-[520px]",
          )}
        >
          <Link to="/" className="flex flex-col items-center gap-[3px] px-5 py-2 text-[12px]">
            {({ isActive }) => (
              <>
                <Home className={cn("h-[21px] w-[21px]", isActive ? "text-promo-ink" : "text-promo-label")} />
                <span className={isActive ? "text-promo-ink" : "text-promo-label"}>Πορτοφόλι</span>
              </>
            )}
          </Link>
          <Link to="/promo" className="flex flex-col items-center gap-[3px] px-5 py-2 text-[12px]">
            {({ isActive }) => (
              <>
                <Images className={cn("h-[21px] w-[21px]", isActive ? "text-promo-ink" : "text-promo-label")} />
                <span className={isActive ? "text-promo-ink" : "text-promo-label"}>Προβολή</span>
              </>
            )}
          </Link>
        </div>
      </nav>
    </div>
  );
}
