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

export const holder = { name: "Πέτρος Παπαδόπουλος", initials: "ΠΠ" };

const holderFields: WalletField[] = [
  { label: "ΕΠΩΝΥΜΟ", value: "ΠΑΠΑΔΟΠΟΥΛΟΣ" },
  { label: "SURNAME", value: "PAPADOPOULOS" },
  { label: "ΟΝΟΜΑ", value: "ΠΕΤΡΟΣ" },
  { label: "GIVEN NAME", value: "PETROS" },
  { label: "ΟΝΟΜΑ ΠΑΤΕΡΑ", value: "ΑΝΤΩΝΙΟΣ" },
  { label: "FATHER’S NAME", value: "ANTONIOS" },
  { label: "ΟΝΟΜΑ ΜΗΤΕΡΑΣ (MOTHER’S NAME)", value: "ΜΑΡΙΑ" },
  { label: "ΗΜ. ΓΕΝΝΗΣΗΣ (DATE OF BIRTH)", value: "31/05/1976" },
  { label: "ΤΟΠΟΣ ΓΕΝΝΗΣΗΣ (PLACE OF BIRTH)", value: "ΑΘΗΝΑ" },
  { label: "ΑΡΧΗ ΕΚΔΟΣΗΣ (ISSUANCE OFFICE)", value: "Τ.Α. ΔΕΙΓΜΑΤΟΣ" },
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
