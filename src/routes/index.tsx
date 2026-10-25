import { createFileRoute } from "@tanstack/react-router";
import { PromoGraphic } from "@/components/promo/PromoGraphic";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ψηφιακή Ταυτότητα & Δίπλωμα — Promo" },
      { name: "description", content: "Promotional graphic showing a digital ID card and driving licence on two phones." },
      { property: "og:title", content: "Ψηφιακή Ταυτότητα & Δίπλωμα — Promo" },
      { property: "og:description", content: "Two-phone promotional graphic for a digital wallet app." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-promo-stage p-4">
      <h1 className="sr-only">Ψηφιακή ταυτότητα και άδεια οδήγησης</h1>
      <div className="w-full max-w-[920px] shadow-promo-phone">
        <PromoGraphic />
      </div>
    </main>
  );
}
