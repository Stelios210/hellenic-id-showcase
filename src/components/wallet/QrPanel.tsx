import QRCode from "react-qr-code";
import { cn } from "@/lib/utils";

export function QrPanel({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid place-items-center rounded-[26px] bg-promo-ink p-[26px] text-promo-frame shadow-promo-card",
        className,
      )}
    >
      <QRCode
        value={value}
        size={260}
        level="M"
        bgColor="transparent"
        style={{ width: "100%", height: "auto", maxWidth: 320 }}
      />
    </div>
  );
}
