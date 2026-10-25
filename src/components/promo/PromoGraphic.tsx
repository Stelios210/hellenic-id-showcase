import { useEffect, useRef, useState } from "react";
import { PhoneMockup } from "./PhoneMockup";
import { IdentityCardScreen, type CardData } from "./IdentityCardScreen";

const W = 1730;
const H = 1879;
const HALF = 865;

const common = [
  { label: "ΕΠΩΝΥΜΟ", value: "ΠΑΠΑΔΟΠΟΥΛΟΣ" },
  { label: "SURNAME", value: "PAPADOPOULOS" },
  { label: "ΟΝΟΜΑ", value: "ΠΕΤΡΟΣ" },
  { label: "GIVEN NAME", value: "PETROS" },
];

const cards: { heading: string[]; data: CardData }[] = [
  {
    heading: ["Δελτίο αστυνομικής", "ταυτότητας"],
    data: {
      title: "Δελτίο Ταυτότητας",
      tone: "id",
      primaryLabel: "Αριθμός:",
      primaryValue: "ΠΜ 150906",
      secondaryLabel: "Εκδόθηκε:",
      secondaryValue: "14/06/2018",
      fields: [...common, { label: "ΟΝΟΜΑ ΠΑΤΕΡΑ", value: "ΑΝΤΩΝΙΟΣ" }],
    },
  },
  {
    heading: ["Άδεια οδήγησης"],
    data: {
      title: "Άδεια Οδήγησης",
      tone: "licence",
      primaryLabel: "Αριθμός άδειας:",
      primaryValue: "010023465",
      secondaryLabel: "Ισχύς μέχρι:",
      secondaryValue: "23/05/2065",
      fields: [...common, { label: "ΗΜ. ΓΕΝΝΗΣΗΣ (DATE OF BIRTH)", value: "31/05/1976" }],
    },
  },
];

export function PromoGraphic() {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.2);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => setScale((entries[0]?.contentRect.width ?? W) / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrap} className="relative w-full overflow-hidden" style={{ aspectRatio: `${W} / ${H}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
        {cards.map((c, i) => (
          <section key={i} className="promo-half absolute top-0 h-full overflow-hidden" style={{ left: i * (HALF + 14), width: HALF + (i ? 0 : 0) }}>
            <div className="promo-halftone" />
            <div className="promo-edge-dots" />
            <h2 className="absolute left-[44px] top-[84px] font-promo text-[60px] leading-[1.12] tracking-[0.01em] text-promo-ink">
              {c.heading.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </h2>
            <PhoneMockup className="left-[4px] top-[372px] -rotate-[4deg]">
              <IdentityCardScreen data={c.data} />
            </PhoneMockup>
          </section>
        ))}
        <div className="absolute top-0 h-full w-[14px] bg-promo-ink" style={{ left: HALF }} />
      </div>
    </div>
  );
}
