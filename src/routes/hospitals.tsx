import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Building2, Clock, MapPin, Navigation, Phone, Search, Star, Stethoscope } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/hospitals")({
  head: () => ({ meta: [
    { title: "Nearby Hospitals & Dermatologists — DermaVision AI" },
    { name: "description", content: "Find verified dermatologists and hospitals near you." },
  ]}),
  component: HospitalsPage,
});

const places = [
  { name: "Dr. Anitha Rao", role: "Dermatologist", clinic: "SkinCare Plus", distance: 1.2, rating: 4.9, fee: 600, open: true, phone: "+91 98450 12345", tags: ["Skin Cancer", "Mole Mapping"] },
  { name: "Apollo Dermatology Center", role: "Hospital", clinic: "Apollo Hospitals", distance: 2.4, rating: 4.7, fee: 800, open: true, phone: "+91 80 4646 8666", tags: ["Biopsy", "Surgery", "Oncology"] },
  { name: "Dr. Rajeev Menon", role: "Dermatologist", clinic: "Glow Skin Clinic", distance: 3.1, rating: 4.8, fee: 500, open: false, phone: "+91 99020 88732", tags: ["Pediatric", "Acne"] },
  { name: "Manipal Skin & Cancer Wing", role: "Hospital", clinic: "Manipal Hospitals", distance: 4.6, rating: 4.6, fee: 900, open: true, phone: "+91 80 2502 4444", tags: ["Oncology", "Imaging"] },
  { name: "Dr. Sneha Iyer", role: "Dermatologist", clinic: "Radiance Wellness", distance: 5.8, rating: 4.7, fee: 450, open: true, phone: "+91 95135 47821", tags: ["Cosmetic", "Skin Cancer"] },
  { name: "PHC Yelahanka", role: "Hospital", clinic: "Govt. Primary Health", distance: 6.4, rating: 4.2, fee: 0, open: true, phone: "+91 80 2856 1133", tags: ["Free", "Rural Outreach"] },
];

function HospitalsPage() {
  const [q, setQ] = useState("");
  const filtered = places.filter(p => (p.name + p.clinic + p.tags.join(" ")).toLowerCase().includes(q.toLowerCase()));
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <Badge variant="secondary" className="mb-3">Find Care</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Nearby Hospitals & Dermatologists</h1>
        <p className="mt-2 text-muted-foreground">Verified specialists ready to follow up on your AI scan.</p>

        <div className="mt-6 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name, clinic, or specialty…" className="pl-9 h-11" />
          </div>
          <Button variant="outline" className="h-11"><MapPin className="mr-2 h-4 w-4" /> Bengaluru, KA</Button>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {filtered.map(p => (
            <Card key={p.name} className="p-5 border-border/60 hover:shadow-elevated transition-shadow">
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-glow shrink-0">
                  {p.role === "Hospital" ? <Building2 className="h-6 w-6" /> : <Stethoscope className="h-6 w-6" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <h3 className="font-semibold leading-tight">{p.name}</h3>
                      <p className="text-sm text-muted-foreground">{p.clinic} · {p.role}</p>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="h-4 w-4 fill-warning text-warning" />
                      <span className="font-medium">{p.rating}</span>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 text-muted-foreground"><Navigation className="h-3 w-3" /> {p.distance} km</span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground"><Clock className="h-3 w-3" /> {p.open ? <span className="text-success">Open now</span> : <span className="text-destructive">Closed</span>}</span>
                    <span className="text-muted-foreground">{p.fee === 0 ? "Free consult" : `₹${p.fee} consult`}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tags.map(t => <Badge key={t} variant="secondary" className="text-[10px]">{t}</Badge>)}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" className="bg-gradient-primary text-primary-foreground"><Phone className="mr-2 h-3.5 w-3.5" /> Call</Button>
                    <Button size="sm" variant="outline">Book Visit</Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
