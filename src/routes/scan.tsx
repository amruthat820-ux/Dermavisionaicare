import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle2, Loader2, ShieldCheck, Upload, X } from "lucide-react";
import { useRef, useState } from "react";

export const Route = createFileRoute("/scan")({
  head: () => ({ meta: [
    { title: "AI Skin Scan — DermaVision AI" },
    { name: "description", content: "Upload a skin photo and get an instant AI risk assessment." },
  ]}),
  component: ScanPage,
});

type Result = {
  riskScore: number;
  category: "Low" | "Moderate" | "High";
  conditions: { name: string; confidence: number }[];
  recommendation: string;
};

function ScanPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const onFile = (f: File) => {
    setFile(f); setResult(null);
    const r = new FileReader();
    r.onload = () => setPreview(r.result as string);
    r.readAsDataURL(f);
  };

  const analyze = () => {
    if (!file) return;
    setAnalyzing(true); setProgress(0); setResult(null);
    const t = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(t); return 100; }
        return p + 8;
      });
    }, 120);
    setTimeout(() => {
      clearInterval(t); setProgress(100); setAnalyzing(false);
      const score = Math.floor(Math.random() * 70) + 5;
      const cat: Result["category"] = score < 25 ? "Low" : score < 55 ? "Moderate" : "High";
      setResult({
        riskScore: score,
        category: cat,
        conditions: [
          { name: "Benign Nevus", confidence: 100 - score },
          { name: "Seborrheic Keratosis", confidence: Math.max(5, 60 - score / 2) },
          { name: "Melanoma", confidence: score },
        ],
        recommendation: cat === "Low"
          ? "Continue routine self-monitoring. Re-scan every 3 months."
          : cat === "Moderate"
          ? "Schedule a consultation with a dermatologist within 2 weeks."
          : "Consult a dermatologist immediately. Find nearby specialists from the Hospitals page.",
      });
    }, 1800);
  };

  const reset = () => { setFile(null); setPreview(null); setResult(null); setProgress(0); };

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-2xl">
          <Badge variant="secondary" className="mb-3">AI Diagnostic</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">AI Skin Scan</h1>
          <p className="mt-2 text-muted-foreground">Upload a clear, well-lit close-up of the spot or lesion. Our AI analyzes pigmentation, asymmetry, and border patterns in seconds.</p>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-8">
          <Card className="p-6 border-border/60">
            <h2 className="font-semibold mb-4">1. Upload Image</h2>
            {!preview ? (
              <div
                onClick={() => inputRef.current?.click()}
                onDragOver={e => e.preventDefault()}
                onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) onFile(f); }}
                className="cursor-pointer rounded-2xl border-2 border-dashed border-border hover:border-primary/60 hover:bg-secondary/40 transition-colors p-12 text-center"
              >
                <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-glow mb-4">
                  <Upload className="h-7 w-7" />
                </div>
                <div className="font-medium">Drop image or click to upload</div>
                <div className="text-sm text-muted-foreground mt-1">JPG / PNG, up to 10 MB</div>
                <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) onFile(f); }} />
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden border border-border">
                <img src={preview} alt="upload" className="w-full aspect-square object-cover" />
                {analyzing && <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary-glow to-transparent animate-scan shadow-glow" />}
                <button onClick={reset} className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80" aria-label="Remove">
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="mt-5 flex gap-3">
              <Button onClick={analyze} disabled={!file || analyzing} className="bg-gradient-primary text-primary-foreground shadow-glow flex-1">
                {analyzing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing…</> : "Analyze with AI"}
              </Button>
              {file && <Button variant="outline" onClick={reset}>Reset</Button>}
            </div>
            {analyzing && <Progress value={progress} className="mt-4" />}

            <div className="mt-6 p-4 rounded-xl bg-secondary/50 text-xs text-muted-foreground flex gap-2">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              Your image is processed securely and never shared. Demo mode uses simulated results.
            </div>
          </Card>

          <Card className="p-6 border-border/60">
            <h2 className="font-semibold mb-4">2. AI Risk Assessment</h2>
            {!result && !analyzing && (
              <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground py-16">
                <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-3">
                  <CheckCircle2 className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-sm max-w-xs">Upload an image and run analysis to view detailed AI risk insights here.</p>
              </div>
            )}
            {analyzing && (
              <div className="h-full flex flex-col items-center justify-center py-16">
                <Loader2 className="h-10 w-10 text-primary animate-spin mb-3" />
                <p className="text-sm text-muted-foreground">Running dermatology model…</p>
              </div>
            )}
            {result && (
              <div className="space-y-5 animate-fade-in">
                <div className="rounded-2xl p-5 bg-gradient-soft border border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Overall Risk</span>
                    <Badge className={
                      result.category === "Low" ? "bg-success text-success-foreground"
                      : result.category === "Moderate" ? "bg-warning text-warning-foreground"
                      : "bg-destructive text-destructive-foreground"
                    }>{result.category}</Badge>
                  </div>
                  <div className="mt-2 flex items-end gap-2">
                    <div className="text-5xl font-bold text-gradient">{result.riskScore}</div>
                    <div className="text-muted-foreground pb-2">/ 100</div>
                  </div>
                  <Progress value={result.riskScore} className="mt-3" />
                </div>

                <div>
                  <div className="text-sm font-medium mb-2">Predicted Conditions</div>
                  <div className="space-y-2">
                    {result.conditions.map(c => (
                      <div key={c.name}>
                        <div className="flex justify-between text-sm">
                          <span>{c.name}</span>
                          <span className="text-muted-foreground">{Math.round(c.confidence)}%</span>
                        </div>
                        <Progress value={c.confidence} className="mt-1 h-2" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`rounded-xl p-4 border flex gap-3 ${
                  result.category === "High" ? "bg-destructive/10 border-destructive/30" : "bg-secondary border-border"
                }`}>
                  <AlertTriangle className={`h-5 w-5 shrink-0 mt-0.5 ${result.category === "High" ? "text-destructive" : "text-primary"}`} />
                  <div className="text-sm">
                    <div className="font-medium mb-1">Recommendation</div>
                    <p className="text-muted-foreground">{result.recommendation}</p>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </section>
    </PageShell>
  );
}
