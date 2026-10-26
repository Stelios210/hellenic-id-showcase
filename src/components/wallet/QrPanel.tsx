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
        "grid place-items-center rounded-[4px] bg-wallet-paper p-[26px] text-wallet-dark",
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
