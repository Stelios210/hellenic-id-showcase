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
    <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M8 20 24 11l2.5 4a3.5 3.5 0 0 0 4.8 1.3L34 20 20 28l-2.5-4a3.5 3.5 0 0 0-4.8-1.3z" />
      <path d="M14 26h24v4a4 4 0 0 0 0 8v4H14v-4a4 4 0 0 0 0-8z" />
      <path d="M20 31h12M20 36h8" />
    </g>
  </svg>;
}
function MyAutoIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true">
    <path className="wallet-svc-myauto" d="M14 3.5h20c6.1 0 11 4.9 11 11v11.5c0 6.1-4.9 11-11 11H22.5l-9.5 7 2.6-7.8C9 34.8 3 30.2 3 23.5v-9C3 8.4 7.9 3.5 14 3.5z" />
    <text x="12.5" y="23" textAnchor="middle" fontSize="11.5" fontWeight="800" className="wallet-svc-text">my</text>
    <g className="wallet-svc-text" transform="translate(-0.5 -2)">
      <path d="M24.5 29.8v-1.1c0-1.1.8-2.05 1.9-2.3l1.5-.35 1.9-2.35c.65-.85 1.6-1.3 2.6-1.3h2.4c1 0 1.95.45 2.6 1.3l1.9 2.35 1.5.35c1.1.25 1.9 1.2 1.9 2.3v1.1z" />
      <circle cx="28" cy="30.6" r="2.4" />
      <circle cx="39" cy="30.6" r="2.4" />
    </g>
    <g transform="translate(-0.5 -2)">
      <circle cx="28" cy="30.6" r="1" className="wallet-svc-myauto" />
      <circle cx="39" cy="30.6" r="1" className="wallet-svc-myauto" />
    </g>
  </svg>;
}
function InsuranceIcon() {
  const c = ["wallet-hex-1","wallet-hex-2","wallet-hex-3","wallet-hex-4","wallet-hex-5","wallet-hex-6"];
  return <svg viewBox="0 0 48 48" aria-hidden="true">
    {c.map((cls, i) => <path key={cls} className={cls} d="M24 24 L24 4 L41.3 14 Z" transform={`rotate(${i * 60} 24 24)`} />)}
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
