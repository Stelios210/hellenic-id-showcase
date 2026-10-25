import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Eye, EyeOff, QrCode } from "lucide-react";
import { toast } from "sonner";
import { AppFrame } from "@/components/wallet/AppFrame";
import { CardStage } from "@/components/wallet/CardStage";
import { getDocument } from "@/lib/documents";

export const Route = createFileRoute("/eggrafo/$id")({
  loader: ({ params }) => {
    const doc = getDocument(params.id);
    if (!doc) throw notFound();
    return doc;
  },
  head: () => ({
    meta: [
      { title: "Το έγγραφό μου — Ψηφιακό Πορτοφόλι" },
      {
        name: "description",
        content: "Προβολή ενός εγγράφου με τον αριθμό του, τα στοιχεία του και τον QR κωδικό.",
      },
      { property: "og:title", content: "Το έγγραφό μου — Ψηφιακό Πορτοφόλι" },
      {
        property: "og:description",
        content: "Προβολή ενός εγγράφου με τον αριθμό του, τα στοιχεία του και τον QR κωδικό.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DocumentScreen,
});

function DocumentScreen() {
  const doc = Route.useLoaderData();
  const [hidden, setHidden] = useState(false);

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(doc.primaryValue);
      toast.success("Ο αριθμός αντιγράφηκε");
    } catch {
      toast.error("Η αντιγραφή δεν ήταν δυνατή");
    }
  }

  return (
    <AppFrame showBack>
      <div className="relative mx-auto w-full max-w-[330px]">
        <div className={hidden ? "select-none blur-[18px]" : undefined}>
          <CardStage data={doc} />
        </div>
        {hidden && (
          <button
            type="button"
            onClick={() => setHidden(false)}
            className="absolute inset-0 grid place-items-center rounded-[34px]"
          >
            <span className="flex items-center gap-2 rounded-full bg-promo-ink px-5 py-3 text-[15px] font-medium text-promo-btn-text">
              <Eye className="h-[18px] w-[18px]" />
              Πατήστε για εμφάνιση
            </span>
          </button>
        )}
      </div>

      <h1 className="mt-7 text-center text-[22px] font-medium">{doc.title}</h1>
      <p className="mt-1 text-center text-[14px] text-promo-label">
        {doc.primaryLabel} <span className="font-promo-mono text-promo-ink">{doc.primaryValue}</span>
      </p>

      <div className="mt-7 grid gap-[12px]">
        <Link to="/qr/$id" params={{ id: doc.id }} className="promo-btn h-[62px] w-full gap-3 text-[17px]">
          <QrCode className="h-[22px] w-[22px]" />
          Προβολή QR κωδικού
        </Link>
        <div className="grid grid-cols-2 gap-[12px]">
          <button type="button" onClick={copyNumber} className="promo-btn h-[54px] gap-2 text-[15px]">
            <Copy className="h-[18px] w-[18px]" />
            Αντιγραφή
          </button>
          <button
            type="button"
            onClick={() => setHidden((value) => !value)}
            className="promo-btn h-[54px] gap-2 text-[15px]"
          >
            {hidden ? <Eye className="h-[18px] w-[18px]" /> : <EyeOff className="h-[18px] w-[18px]" />}
            {hidden ? "Εμφάνιση" : "Απόκρυψη"}
          </button>
        </div>
      </div>

      <p className="mt-7 text-center text-[13px] text-promo-label">
        Επίδειξη: τα στοιχεία είναι ενδεικτικά.
      </p>
    </AppFrame>
  );
}
