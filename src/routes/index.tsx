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
    <g stroke="var(--wallet-shell)" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      <rect x="21" y="25" width="20" height="12" rx="2.5" fill="var(--wallet-paper)" />
      <g transform="rotate(14 18 21)">
        <rect x="8" y="8" width="20" height="27" rx="2.5" fill="var(--wallet-paper)" />
        <rect x="12.5" y="12.5" width="11" height="8" fill="none" />
      </g>
    </g>
  </svg>;
}
function MyAutoIcon() {
  return <svg viewBox="0 0 48 48" aria-hidden="true">
    <path className="wallet-svc-myauto" d="M21 4a15 15 0 1 1-6.2 28.7L9.5 37.5l1.2-7.3A15 15 0 0 1 21 4z" />
    <text x="21" y="23.5" textAnchor="middle" fontSize="13" fontWeight="700" className="wallet-svc-text">my</text>
    <g className="wallet-svc-car" transform="translate(-4 -5)">
      <path d="M26 39.5v-3.2c0-1.3.9-2.4 2.2-2.7l2-.5 2.6-3.3c.8-1 2-1.6 3.3-1.6h3.4c1.3 0 2.5.6 3.3 1.6l2.6 3.3 .6.2c.9.3 1.5 1.2 1.5 2.2v4z" />
      <path className="wallet-svc-text" stroke="none" d="M32.4 32.9l1.9-2.4c.4-.5 1-.8 1.7-.8h1.6v3.2zM39.1 29.7h1.4c.7 0 1.3.3 1.7.8l1.9 2.4h-5z" />
      <circle cx="31" cy="40" r="2.7" />
      <circle cx="42" cy="40" r="2.7" />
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
