import { useEffect, useRef, useState } from "react";
import { IdentityCardScreen, type CardData } from "@/components/promo/IdentityCardScreen";
import { cn } from "@/lib/utils";

/** The card screen is laid out at the phone mockup's inner size; this box scales it to fit. */
const CW = 794;
const CH = 1686;

export function CardStage({ data, className = "" }: { data: CardData; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => setScale((entries[0]?.contentRect.width ?? CW) / CW));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrap}
      className={cn("relative w-full overflow-hidden rounded-[34px] bg-promo-panel shadow-promo-phone", className)}
      style={{ aspectRatio: `${CW} / ${CH}` }}
    >
      {scale > 0 && (
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: CW, height: CH, transform: `scale(${scale})` }}
        >
          <IdentityCardScreen data={data} />
        </div>
      )}
    </div>
  );
}
