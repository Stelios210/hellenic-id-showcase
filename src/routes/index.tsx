import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Car, ChevronRight, Eye, Plus, Ticket, HeartPulse, X } from "lucide-react";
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
      <div className="wallet-section-heading"><h2>Το πορτοφόλι μου</h2><Button variant="ghost" className="wallet-small-link" onClick={() => setService("Το πορτοφόλι μου")}>Προβολή<ChevronRight /></Button></div>
      <div className="grid grid-cols-3 gap-4 pb-6">
        {[{label:"Εισιτήρια",Icon:Ticket},{label:"My auto",Icon:Car},{label:"Ασφαλιστική ικανότητα",Icon:HeartPulse}].map(({label,Icon}) => <Button key={label} variant="ghost" className="wallet-service" onClick={() => setService(label)}><span className="wallet-service-icon"><Icon /></span><span>{label}</span></Button>)}
      </div>
    </div>
    <section className="wallet-band">
      <div className="wallet-section-heading"><h2>Η θυρίδα μου</h2><Button variant="ghost" className="wallet-small-link" onClick={() => setService("Η θυρίδα μου")}>Προβολή<ChevronRight /></Button></div>
      <div className="wallet-empty-inbox">Δεν υπάρχουν έγγραφα στη θυρίδα.</div>
    </section>
    <section className="wallet-band">
      <div className="wallet-section-heading"><h2>Επίκαιρες υπηρεσίες</h2></div>
      <div className="grid grid-cols-2 gap-3">
        {["Έκδοση Προσωπικού αριθμού", "Εθνικό Μητρώο Επικοινωνίας"].map(label => <Button key={label} variant="outline" className="wallet-service-card" onClick={() => setService(label)}>{label}<ChevronRight /></Button>)}
      </div>
    </section>
    <div className="px-4 pt-5 text-[12px] leading-relaxed text-wallet-label">Ανεπίσημη επίδειξη. Δεν αποτελεί αποδεικτικό ταυτότητας και δεν συνδέεται με κρατικές υπηρεσίες.</div>
    <Button className="wallet-add" size="icon" aria-label="Προσθήκη εγγράφου" onClick={() => setService("Προσθήκη εγγράφου")}><Plus /></Button>
    <Dialog open={service !== null} onOpenChange={open => {if (!open) setService(null);}}><DialogContent><DialogTitle>{service}</DialogTitle><DialogDescription>Η υπηρεσία δεν είναι διαθέσιμη στην ανεπίσημη επίδειξη. Περιλαμβάνονται μόνο δύο ενδεικτικά έγγραφα, χωρίς κρατική σύνδεση.</DialogDescription></DialogContent></Dialog>
  </AppFrame>;
}
