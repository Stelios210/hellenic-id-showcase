import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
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
      { title: "Ενδεικτικός QR κωδικός — Πορτοφόλι επίδειξης" },
      {
        name: "description",
        content: "Ενδεικτικός QR κωδικός χωρίς κρατική επαλήθευση ή ισχύ ταυτοποίησης.",
      },
      { property: "og:title", content: "Ενδεικτικός QR κωδικός — Πορτοφόλι επίδειξης" },
      {
        property: "og:description",
        content: "Ενδεικτικός QR κωδικός χωρίς κρατική επαλήθευση ή ισχύ ταυτοποίησης.",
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
    <AppFrame showBack className="px-6">
      <h1 className="mt-4 text-center text-[20px]">QR κωδικός</h1>
      <p className="mt-2 text-center text-[14px] text-wallet-label">{doc.title}</p>
      <QrPanel value={doc.qrPayload} className="mt-8" />
      <p className="mt-6 text-center text-[14px] leading-relaxed text-wallet-label">Ενδεικτικός κωδικός · Δεν παρέχει κρατική επαλήθευση ή αποδεικτικό ταυτότητας.</p>
      <p className="mt-3 text-center text-[12px] text-wallet-label">Ο κωδικός της επίδειξης είναι σταθερός και δεν λήγει.</p>
      <Button asChild className="wallet-paper-button mt-8 w-full"><Link to="/eggrafo/$id" params={{id:doc.id}}>Επιστροφή στο έγγραφο</Link></Button>
    </AppFrame>
  );
}
