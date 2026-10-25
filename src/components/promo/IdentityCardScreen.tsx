import portrait from "@/assets/portrait.jpg";

export type CardData = {
  title: string;
  tone: "id" | "licence";
  primaryLabel: string;
  primaryValue: string;
  secondaryLabel: string;
  secondaryValue: string;
  fields: { label: string; value: string }[];
};

function WalletIcon() {
  return (
    <svg viewBox="0 0 48 40" className="h-[40px] w-[52px]" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M6 10 L34 3 L37 10" />
      <rect x="3" y="10" width="40" height="27" rx="3" />
      <rect x="31" y="19" width="14" height="9" rx="2" />
      <circle cx="37" cy="23.5" r="1.6" fill="currentColor" />
    </svg>
  );
}

function QrGlyph({ size = 52 }: { size?: number }) {
  const cells = [
    "1110101", "1010011", "1110110", "0011010", "1101011", "1011001", "1110111",
  ];
  return (
    <svg viewBox="0 0 14 14" width={size} height={size}>
      {[0, 1, 2].map((i) => {
        const [x, y] = ([[0, 0], [9, 0], [0, 9]] as const)[i as 0 | 1 | 2];
        return (
          <g key={i} fill="currentColor">
            <path d={`M${x} ${y}h5v5h-5z M${x + 1} ${y + 1}v3h3v-3z`} fillRule="evenodd" />
            <rect x={x + 1.8} y={y + 1.8} width="1.4" height="1.4" />
          </g>
        );
      })}
      {cells.map((row, r) =>
        row.split("").map((c, k) =>
          c === "1" && !((r < 2 && k < 2) || (r < 2 && k > 4) || (r > 4 && k < 2)) ? (
            <rect key={`${r}-${k}`} x={5.5 + k * 1.1 - 3} y={5.5 + r * 1.1 - 3} width="1" height="1" fill="currentColor" />
          ) : null,
        ),
      )}
    </svg>
  );
}

function ScanIcon() {
  return (
    <span className="relative inline-flex h-[54px] w-[58px] items-center justify-center">
      <svg viewBox="0 0 58 54" className="absolute inset-0" fill="none" stroke="currentColor" strokeWidth="2.4">
        <path d="M2 14V2h12M44 2h12v12M56 40v12H44M14 52H2V40" />
      </svg>
      <QrGlyph size={34} />
    </span>
  );
}

function Guilloche() {
  const rings = Array.from({ length: 18 }, (_, i) => i);
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 700 1100" preserveAspectRatio="none">
      <g fill="none" stroke="var(--promo-line)" strokeWidth="1">
        {rings.map((i) => (
          <path
            key={i}
            d={`M${-40 + i * 4} ${220 + i * 6} C ${120} ${80 - i * 3}, ${560} ${120 + i * 8}, ${740 - i * 3} ${280 + i * 5} S ${520} ${900 - i * 6}, ${300} ${980 - i * 4} S ${-20} ${700 + i * 8}, ${-40 + i * 4} ${220 + i * 6}`}
          />
        ))}
        {rings.slice(0, 12).map((i) => (
          <ellipse key={`e${i}`} cx="350" cy="420" rx={60 + i * 9} ry={70 + i * 11} transform={`rotate(${i * 6} 350 420)`} />
        ))}
      </g>
      <g fill="var(--promo-line)" opacity="0.8">
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x="270" y={330 + i * 20} width="160" height="8" rx="2" />
        ))}
      </g>
    </svg>
  );
}

export function IdentityCardScreen({ data }: { data: CardData }) {
  const toneClass = data.tone === "id" ? "bg-promo-id" : "bg-promo-licence";
  return (
    <div className="relative h-full w-full overflow-hidden bg-promo-panel font-promo text-promo-ink">
      {/* coloured header */}
      <div className={`relative h-[430px] ${toneClass}`}>
        <div className="flex h-[150px] items-center px-[46px] pt-[30px]">
          <svg viewBox="0 0 24 24" className="h-[44px] w-[44px]" fill="none" stroke="currentColor" strokeWidth="2.6">
            <path d="M15 4 7 12l8 8" />
          </svg>
          <div className="flex-1 text-center text-[34px] tracking-wide">{data.title}</div>
          <div className="flex flex-col gap-[7px]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-[9px] w-[9px] rounded-full bg-promo-ink" />
            ))}
          </div>
        </div>
        <div className="pl-[62px] pt-[20px]">
          <div className="text-[27px] text-promo-ink/75">{data.primaryLabel}</div>
          <div className="mt-[6px] font-promo-mono text-[56px] font-bold whitespace-nowrap tracking-wider">{data.primaryValue}</div>
          <div className="mt-[22px] text-[27px] text-promo-ink/75">{data.secondaryLabel}</div>
          <div className="mt-[2px] font-promo-mono text-[36px] tracking-wider">{data.secondaryValue}</div>
        </div>
      </div>

      {/* portrait */}
      <div className="absolute left-[478px] top-[160px] h-[300px] w-[300px] overflow-hidden rounded-[22px] bg-promo-ink p-[8px] shadow-promo-card">
        <img src={portrait} alt="Δείγμα φωτογραφίας" className="h-full w-full rounded-[16px] object-cover" />
      </div>

      {/* security pattern */}
      <div className="absolute inset-x-0 bottom-0 top-[430px]">
        <Guilloche />
      </div>

      {/* buttons */}
      <div className="relative px-[90px] pt-[96px]">
        <div className="grid grid-cols-2 gap-[22px]">
          <button className="promo-btn h-[94px] justify-start gap-[18px] px-[26px]">
            <WalletIcon />
            <span className="whitespace-nowrap text-left text-[24px] leading-[1.15]">
              Προσθήκη στο
              <br />
              <b className="text-[25px]">Wallet</b>
            </span>
          </button>
          <button className="promo-btn h-[94px] gap-[18px]">
            <ScanIcon />
            <span className="text-[30px]">Quick Scan</span>
          </button>
        </div>
        <button className="promo-btn mt-[22px] h-[96px] w-full gap-[18px]">
          <QrGlyph size={56} />
          <span className="text-[27px]">
            Προβολή <b>QR κωδικού</b>
          </span>
        </button>

        <div className="mt-[44px]">
          {data.fields.map((f) => (
            <div key={f.label} className="border-b border-promo-ink/40 pb-[18px] pt-[28px]">
              <div className="text-[26px] uppercase text-promo-label">{f.label}</div>
              <div className="font-promo-cond text-[62px] uppercase leading-[1.05] tracking-wide">{f.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
