import { createFileRoute } from "@tanstack/react-router";
import { AppFrame } from "@/components/wallet/AppFrame";
import { DocumentTile } from "@/components/wallet/DocumentTile";
import { documents, holder } from "@/lib/documents";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ψηφιακό Πορτοφόλι — Ταυτότητα & Άδεια οδήγησης" },
      {
        name: "description",
        content: "Δείτε την ψηφιακή ταυτότητα και την άδεια οδήγησης σας, με QR κωδικό επαλήθευσης.",
      },
      { property: "og:title", content: "Ψηφιακό Πορτοφόλι" },
      {
        property: "og:description",
        content: "Ψηφιακή ταυτότητα και άδεια οδήγησης στο κινητό, με QR κωδικό επαλήθευσης.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WalletHome,
});

function WalletHome() {
  return (
    <AppFrame>
      <section className="mt-2 flex items-center gap-4 rounded-[26px] bg-wallet-surface p-[20px]">
        <span className="grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full bg-promo-id text-[20px] font-semibold">
          {holder.initials}
        </span>
        <div className="min-w-0">
          <div className="truncate text-[20px] font-medium">{holder.name}</div>
          <div className="text-[14px] text-promo-label">
            {documents.length} έγγραφα στο πορτοφόλι
          </div>
        </div>
      </section>

      <h2 className="mb-3 mt-9 text-[14px] uppercase tracking-[0.16em] text-promo-label">
        Τα έγγραφά μου
      </h2>
      <div className="grid gap-[18px]">
        {documents.map((doc) => (
          <DocumentTile key={doc.id} doc={doc} />
        ))}
      </div>

      <p className="mt-9 text-[13px] leading-relaxed text-promo-label">
        Επίδειξη: όλα τα ονόματα, οι αριθμοί και οι ημερομηνίες είναι ενδεικτικά στοιχεία και
        αποθηκεύονται μόνο στη συσκευή σας.
      </p>
    </AppFrame>
  );
}
