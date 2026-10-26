export type DocTone = "id" | "licence";
export type DocumentId = "tautotita" | "adeia";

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
    fields: [...holderFields, { label: "ΟΝΟΜΑ ΠΑΤΕΡΑ", value: "ΑΝΤΩΝΙΟΣ" }],
    qrPayload: "GR-ID|PM150906|PAPADOPOULOS|PETROS|1976-05-31|SIG-9F4C2A7E",
  },
  {
    id: "adeia",
    tone: "licence",
    label: "Άδεια οδήγησης",
    title: "Άδεια Οδήγησης",
    heading: ["Άδεια οδήγησης"],
    primaryLabel: "Αριθμός άδειας:",
    primaryValue: "010023465",
    secondaryLabel: "Ισχύς μέχρι:",
    secondaryValue: "23/05/2065",
    fields: [...holderFields, { label: "ΗΜ. ΓΕΝΝΗΣΗΣ (DATE OF BIRTH)", value: "31/05/1976" }],
    qrPayload: "GR-DL|010023465|PAPADOPOULOS|PETROS|1976-05-31|SIG-3B81D502",
  },
];

export function getDocument(id: string | undefined): WalletDocument | undefined {
  return documents.find((doc) => doc.id === id);
}
