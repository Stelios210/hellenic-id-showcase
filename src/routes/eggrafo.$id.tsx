import { createFileRoute, notFound } from "@tanstack/react-router";
import { AppFrame } from "@/components/wallet/AppFrame";
import { WalletDocumentView } from "@/components/wallet/WalletDocumentView";
import { getDocument } from "@/lib/documents";

export const Route = createFileRoute("/eggrafo/$id")({
  loader: ({ params }) => {
    const doc = getDocument(params.id);
    if (!doc) throw notFound();
    return doc;
  },
  head: () => ({
    meta: [
      { title: "Ενδεικτικό έγγραφο — Πορτοφόλι επίδειξης" },
      {
        name: "description",
        content: "Ανεπίσημη προβολή ενδεικτικού εγγράφου. Δεν ισχύει για ταυτοποίηση.",
      },
      { property: "og:title", content: "Ενδεικτικό έγγραφο — Πορτοφόλι επίδειξης" },
      {
        property: "og:description",
        content: "Ανεπίσημη προβολή ενδεικτικού εγγράφου. Δεν ισχύει για ταυτοποίηση.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DocumentScreen,
});


function DocumentScreen() {
  const doc = Route.useLoaderData();
  return <AppFrame document><WalletDocumentView doc={doc} /></AppFrame>;
}
