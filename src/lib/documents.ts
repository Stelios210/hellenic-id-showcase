export type DocTone = "id";
export type DocumentId = "tautotita";

export type WalletField = { label: string; value: string };

export type WalletDocument = {
  id: DocumentId;
  tone: DocTone;
  /** Short name used in lists. */
  label: string;
  /** Card headline. */
  title: string;
  /** Lines of the big heading in the promo graphic. */
  heading: string[];
  primaryLabel: string;
  primaryValue: string;
  secondaryLabel: string;
  secondaryValue: string;
  fields: WalletField[];
  /** Text encoded in the verification QR code. */
  qrPayload: string;
};

export const holder = { name: "Αστέριος Ταουσιανής", initials: "ΑΤ" };

const holderFields: WalletField[] = [
  { label: "ΕΠΩΝΥΜΟ", value: "ΤΑΟΥΣΙΑΝΗΣ" },
  { label: "SURNAME", value: "TAOUSIANIS" },
  { label: "ΟΝΟΜΑ", value: "ΑΣΤΕΡΙΟΣ" },
  { label: "GIVEN NAME", value: "ASTERIOS" },
  { label: "ΟΝΟΜΑ ΠΑΤΕΡΑ", value: "ΧΡΗΣΤΟΣ" },
  { label: "FATHER’S NAME", value: "CHRISTOS" },
  { label: "ΟΝΟΜΑ ΜΗΤΕΡΑΣ (MOTHER’S NAME)", value: "ΧΡΥΣΟΥΛΑ" },
  { label: "ΗΜ. ΓΕΝΝΗΣΗΣ (DATE OF BIRTH)", value: "25/04/2008" },
  { label: "ΤΟΠΟΣ ΓΕΝΝΝΗΣΗΣ (PLACE OF BIRTH)", value: "ΘΕΣΣΑΛΟΝΙΚΗ" },
  { label: "ΑΡΧΗ ΕΚΔΟΣΗΣ (ISSUANCE OFFICE)", value: "Τ.Α. ΠΥΛΑΙΑΣ-ΧΟΡΤΙΑΤΗ" },
];

/** Everything here is sample data for the demo — no real person or document. */
export const documents: WalletDocument[] = [
  {
    id: "tautotita",
    tone: "id",
    label: "Δελτίο ταυτότητας",
    title: "Δελτίο Ταυτότητας",
    heading: ["Δελτίο αστυνομικής", "ταυτότητας"],
    primaryLabel: "Αριθμός:",
    primaryValue: "ΠΜ 150906",
    secondaryLabel: "Ημ. Έκδοσης:",
    secondaryValue: "14/06/2018",
    fields: holderFields,
    qrPayload: `UNOFFICIAL-DEMO|PM150906|${holderFields.map(field => field.value).join("|")}`,
  },
];

export function getDocument(id: string | undefined): WalletDocument | undefined {
  return documents.find((doc) => doc.id === id);
}
