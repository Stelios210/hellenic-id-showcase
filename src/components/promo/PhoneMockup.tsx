import type { ReactNode } from "react";

/** Black handset; the whole phone + screen rotate together as one unit. */
export function PhoneMockup({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`absolute w-[740px] h-[1720px] rounded-[90px] bg-promo-frame p-[28px] pt-[86px] shadow-promo-phone ${className}`}>
      <span className="absolute left-1/2 top-[38px] h-[14px] w-[104px] -translate-x-1/2 rounded-full bg-promo-speaker" />
      <span className="absolute left-[196px] top-[38px] h-[16px] w-[16px] rounded-full bg-promo-speaker" />
      <div className="h-full w-full overflow-hidden rounded-t-[30px] rounded-b-[70px]">{children}</div>
    </div>
  );
}
