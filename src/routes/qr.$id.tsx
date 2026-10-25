import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, ScanLine } from "lucide-react";
import { AppFrame } from "@/components/wallet/AppFrame";
import { QrPanel } from "@/components/wallet/QrPanel";
import { getDocument } from "@/lib/documents";

export const Route = createFileRoute("/qr/$id")({
  loader: ({ params }) => {
    const doc = getDocument(params.id);
    if (!doc) throw notFound();
    return doc;
  },
  head: () => ({
    meta: [
      { title: "QR κωδικός επαλήθευσης — Ψηφιακό Πορτοφόλι" },
      {
        name: "description",
        content: "Δείξτε τον QR κωδικό για να επαληθευτούν τα στοιχεία ενός εγγράφου.",
      },
      { property: "og:title", content: "QR κωδικός επαλήθευσης — Ψηφιακό Πορτοφόλι" },
      {
        property: "og:description",
        content: "Δείξτε τον QR κωδικό για να επαληθευτούν τα στοιχεία ενός εγγράφου.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QrScreen,
});

function QrScreen() {
  const doc = Route.useLoaderData();

  return (
    <AppFrame showBack>
      <h1 className="mt-2 text-[22px] font-medium">QR κωδικός</h1>
      <p className="mt-1 text-[14px] text-promo-label">
        {doc.label} · <span className="font-promo-mono">{doc.primaryValue}</span>
      </p>

      <QrPanel value={doc.qrPayload} className="mt-6" />

      <p className="mt-5 flex items-start gap-2 text-[14px] leading-relaxed text-promo-label">
        <ScanLine className="mt-[2px] h-[18px] w-[18px] shrink-0" />
        Δείξτε αυτόν τον κωδικό σε κάμερα κινητού για να διαβαστούν τα στοιχεία του εγγράφου.
      </p>
      <p className="mt-3 flex items-start gap-2 text-[13px] leading-relaxed text-promo-label">
        <Clock className="mt-[2px] h-[17px] w-[17px] shrink-0" />
        Στην έκδοση επίδειξης ο κωδικός είναι σταθερός και δεν λήγει.
      </p>

      <code className="mt-6 block break-all rounded-[16px] bg-wallet-surface p-4 font-promo-mono text-[12px] leading-relaxed text-promo-label">
        {doc.qrPayload}
      </code>

      <Link to="/eggrafo/$id" params={{ id: doc.id }} className="promo-btn mt-6 h-[54px] w-full text-[15px]">
        Επιστροφή στο έγγραφο
      </Link>
    </AppFrame>
  );
}
