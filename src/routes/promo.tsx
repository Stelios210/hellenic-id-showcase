import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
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
    <main className="min-h-screen bg-promo-stage p-4">
      <h1 className="sr-only">Ψηφιακή ταυτότητα και άδεια οδήγησης</h1>
      <div className="mx-auto w-full max-w-[920px]">
        <Link to="/" className="mb-3 inline-flex items-center gap-2 text-[14px] text-promo-label">
          <ArrowLeft className="h-[18px] w-[18px]" />
          Πίσω στο πορτοφόλι
        </Link>
        <div className="w-full shadow-promo-phone">
          <PromoGraphic />
        </div>
      </div>
    </main>
  );
}
