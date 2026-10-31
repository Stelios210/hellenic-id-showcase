import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ChevronRight, Eye, Plus } from "lucide-react";

const inbox = [
  { title: "Αντίγραφο ψηφιακής ταυτότητας - Copy of digital police ID", date: "14/06/2025" },
  { title: "Ειδικό σήμα κυκλοφορίας οχήματος στο δακτύλιο", date: "23/05/2025" },
  { title: "Βεβαίωση Διαθεσιμότητας", date: "23/05/2025" },
];

function TicketIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true">
    <path className="wallet-svc-icon-fill" d="M4 14a3 3 0 0 1 3-3h34a3 3 0 0 1 3 3v6a4 4 0 0 0 0 8v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6a4 4 0 0 0 0-8z" />
    <g className="wallet-svc-icon-cut">
      <path d="M32 13v4M32 22v4M32 31v4" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <rect x="9" y="19" width="14" height="4" rx="2" />
      <rect x="9" y="26" width="9" height="4" rx="2" />
    </g>
  </svg>;
}
function MyAutoIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true">
    <g className="wallet-svc-icon-fill">
      <path d="M10 22c1-4 3-9 5-9h18c2 0 4 5 5 9z" />
      <path d="M6 24a2 2 0 0 1 2-2h32a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-2v3a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-3H16v3a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-3H8a2 2 0 0 1-2-2z" />
    </g>
    <g className="wallet-svc-icon-cut">
      <rect x="13" y="15" width="22" height="5" rx="2" />
      <circle cx="13" cy="27" r="2" />
      <circle cx="35" cy="27" r="2" />
    </g>
  </svg>;
}
function InsuranceIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true">
    <path className="wallet-svc-icon-fill" d="M24 6c-9 0-16 7-16 15 0 .8.6 1.4 1.4 1.3a3.5 3.5 0 0 1 6.2 0 1.4 1.4 0 0 0 2.5 0 3.5 3.5 0 0 1 5.9-.7V32a4 4 0 0 1-8 0v-.6a2 2 0 0 0-4 0v.6a8 8 0 0 0 16 0V21.6a3.5 3.5 0 0 1 5.9.7 1.4 1.4 0 0 0 2.5 0 3.5 3.5 0 0 1 6.2 0c.8.1 1.4-.5 1.4-1.3C40 13 33 6 24 6z" />
  </svg>;
}
import { AppFrame } from "@/components/wallet/AppFrame";
import { DocumentTile } from "@/components/wallet/DocumentTile";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { documents } from "@/lib/documents";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Πορτοφόλι επίδειξης — Ταυτότητα & Άδεια οδήγησης" },
    { name: "description", content: "Ανεπίσημο ελληνικό πορτοφόλι επίδειξης με δύο ενδεικτικά έγγραφα." },
    { property: "og:title", content: "Πορτοφόλι επίδειξης — Ταυτότητα & Άδεια οδήγησης" },
    { property: "og:description", content: "Ανεπίσημο ελληνικό πορτοφόλι με ενδεικτικά έγγραφα, χωρίς σύνδεση με το gov.gr." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: WalletHome,
});

function WalletHome() {
  const carousel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [service, setService] = useState<string | null>(null);
  function selectDocument(index: number) {
    const el = carousel.current;
    const tile = el?.children.item(index);
    if (el && tile instanceof HTMLElement) el.scrollTo({ left: tile.offsetLeft - el.offsetLeft - 16, behavior: "smooth" });
    setActive(index);
  }
  return <AppFrame>
    <div ref={carousel} className="wallet-carousel" onScroll={(event) => {
      const el = event.currentTarget;
      setActive(Math.round(el.scrollLeft / (el.children[0]?.getBoundingClientRect().width ?? 1)));
    }}>
      {documents.map(doc => <DocumentTile key={doc.id} doc={doc}/>)}
    </div>
    <div className="flex h-8 items-center justify-center gap-2">
      {documents.map((doc,index) => <Button key={doc.id} variant="ghost" size="icon" className="wallet-dot-button" aria-label={doc.label} aria-pressed={active === index} onClick={() => selectDocument(index)}><span className={active === index ? "wallet-dot active" : "wallet-dot"}/></Button>)}
    </div>
    <div className="px-4">
      <Button variant="outline" className="wallet-personal-number" onClick={() => setService("Προσωπικός αριθμός")}><span>Προσωπικός αριθμός</span><Eye className="ml-auto" /></Button>
      <div className="wallet-section-heading"><h2>My wallet</h2><Button variant="ghost" className="wallet-small-link" onClick={() => setService("My wallet")}>Προβολή<ChevronRight /></Button></div>
      <div className="grid grid-cols-3 gap-4 pb-6">
        {[{label:"Εισιτήρια",Icon:TicketIcon},{label:"My auto",Icon:MyAutoIcon},{label:"Ασφαλιστική ικανότητα",Icon:InsuranceIcon}].map(({label,Icon}) => <Button key={label} variant="ghost" className="wallet-service" onClick={() => setService(label)}><span className="wallet-service-icon"><Icon /></span><span>{label}</span></Button>)}
      </div>
    </div>
    <section className="wallet-band">
      <div className="wallet-section-heading"><h2>Η θυρίδα μου</h2><Button variant="ghost" className="wallet-small-link" onClick={() => setService("Η θυρίδα μου")}>Προβολή<ChevronRight /></Button></div>
      <div className="wallet-tab-row">
        {inbox.map(item => <Button key={item.title} variant="outline" className="wallet-tab" onClick={() => setService(item.title)}><span>{item.title}</span><small>{item.date} - Σε ισχύ</small></Button>)}
      </div>
    </section>
    <section className="wallet-band">
      <div className="wallet-section-heading"><h2>Επίκαιρες υπηρεσίες</h2><Button variant="ghost" className="wallet-small-link" onClick={() => setService("Όλες οι υπηρεσίες")}>Όλες οι υπηρεσίες<ChevronRight /></Button></div>
      <div className="wallet-tab-row">
        {["Έκδοση Προσωπικού αριθμού", "Εθνικό Μητρώο Επικοινωνίας", "Βεβαίωση Επιλεξιμότητας"].map((label, i) => <Button key={label} variant="outline" className="wallet-tab" onClick={() => setService(label)}><span>{i + 1}. {label}</span></Button>)}
      </div>
    </section>
    <div className="px-4 pt-5 text-[12px] leading-relaxed text-wallet-label">Ανεπίσημη επίδειξη. Δεν αποτελεί αποδεικτικό ταυτότητας και δεν συνδέεται με κρατικές υπηρεσίες.</div>
    <Button className="wallet-add" size="icon" aria-label="Προσθήκη εγγράφου" onClick={() => setService("Προσθήκη εγγράφου")}><Plus /></Button>
    <Dialog open={service !== null} onOpenChange={open => {if (!open) setService(null);}}><DialogContent><DialogTitle>{service}</DialogTitle><DialogDescription>Η υπηρεσία δεν είναι διαθέσιμη στην ανεπίσημη επίδειξη. Περιλαμβάνονται μόνο δύο ενδεικτικά έγγραφα, χωρίς κρατική σύνδεση.</DialogDescription></DialogContent></Dialog>
  </AppFrame>;
}
