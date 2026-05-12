import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Activity, Camera, Languages, LineChart, MapPin, Mic, ShieldCheck, Sparkles } from "lucide-react";
import hero from "@/assets/hero-derma.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DermaVision AI — AI Skin Cancer Detection" },
      { name: "description", content: "AI-powered skin cancer screening, progress tracking, and dermatologist matching for rural and urban India." },
      { property: "og:title", content: "DermaVision AI" },
      { property: "og:description", content: "Early skin cancer detection powered by AI." },
    ],
  }),
  component: Home,
});

const features = [
  { icon: Camera, title: "AI Skin Scan", desc: "Upload a photo. Our model returns risk indicators in seconds.", to: "/scan" },
  { icon: LineChart, title: "Progress Tracking", desc: "Monitor lesion changes over time with visual timelines.", to: "/progress" },
  { icon: MapPin, title: "Nearby Care", desc: "Find verified dermatologists and hospitals around you.", to: "/hospitals" },
  { icon: Mic, title: "Voice Assistant", desc: "Hands-free interaction for users who cannot type.", to: "/voice" },
  { icon: Languages, title: "Multi-language", desc: "English, हिन्दी, ಕನ್ನಡ — local language for local care.", to: "/assistant" },
  { icon: ShieldCheck, title: "Private & Secure", desc: "Your scans stay confidential. Encryption end-to-end.", to: "/scan" },
];

function Home() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div className="absolute inset-0 opacity-40 mix-blend-screen" style={{ backgroundImage: `url(${hero})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-10 items-center">
          <div className="text-primary-foreground animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" /> 
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              Early skin cancer detection,<br />
              <span className="text-gradient bg-gradient-to-r from-cyan-200 to-white bg-clip-text">in every village.</span>
            </h1>
            <p className="mt-5 text-lg text-white/80 max-w-xl">
              DermaVision AI brings dermatology-grade screening to your phone — with voice support, local languages, and instant referrals to nearby specialists.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 shadow-elevated">
                <Link to="/scan"><Camera className="mr-2 h-4 w-4" /> Start AI Scan</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/15">
                <Link to="/assistant">Talk to Assistant</Link>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              {[["98%", "Accuracy"], ["12s", "Avg. Scan"], ["3", "Languages"]].map(([n, l]) => (
                <div key={l}>
                  <div className="text-2xl font-bold">{n}</div>
                  <div className="text-xs text-white/70 uppercase tracking-wider">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative animate-float hidden lg:block">
            <div className="relative aspect-square max-w-md ml-auto rounded-3xl overflow-hidden shadow-elevated border border-white/20">
              <img src={hero} alt="AI scanning skin" width={1536} height={1024} className="w-full h-full object-cover" />
              <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-300 to-transparent animate-scan shadow-glow" />
              <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 text-foreground text-sm">
                <div className="flex items-center gap-2 font-medium"><Activity className="h-4 w-4 text-primary" /> Risk Score: <span className="text-success">Low (8%)</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-primary">Features</div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Healthcare, reimagined</h2>
          <p className="mt-3 text-muted-foreground">Everything you need for early skin cancer screening, from your pocket.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Link key={f.title} to={f.to} className="group">
              <Card className="p-6 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated border-border/60">
                <div className="h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-glow mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="text-sm text-muted-foreground mt-1.5">{f.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-gradient-hero p-10 lg:p-16 text-primary-foreground shadow-elevated relative overflow-hidden">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-glow/30 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Your first scan is free.</h2>
            <p className="mt-3 text-white/80">Upload a clear photo of any spot or mole. Get an instant AI risk reading and a referral if needed.</p>
            <Button asChild size="lg" className="mt-6 bg-white text-primary hover:bg-white/90">
              <Link to="/scan">Start Free Scan</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
