import { createFileRoute } from "@tanstack/react-router";
import { AppFrame } from "@/components/wallet/AppFrame";
import { PromoGraphic } from "@/components/promo/PromoGraphic";

export const Route = createFileRoute("/promo")({
  head: () => ({
    meta: [
      { title: "Προβολή — Ψηφιακή Ταυτότητα & Δίπλωμα" },
      {
        name: "description",
        content: "Διαφημιστική εικόνα με δύο κινητά: ψηφιακή ταυτότητα και άδεια οδήγησης.",
      },
      { property: "og:title", content: "Προβολή — Ψηφιακή Ταυτότητα & Δίπλωμα" },
      {
        property: "og:description",
        content: "Διαφημιστική εικόνα με δύο κινητά: ψηφιακή ταυτότητα και άδεια οδήγησης.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Promo,
});

function Promo() {
  return (
    <AppFrame wide className="px-5 pt-2">
      <h1 className="sr-only">Ψηφιακή ταυτότητα και άδεια οδήγησης</h1>
      <div className="w-full overflow-hidden rounded-[22px] shadow-promo-phone">
        <PromoGraphic />
      </div>
    </AppFrame>
  );
}
