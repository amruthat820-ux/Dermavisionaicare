import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mic, MicOff, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/voice")({
  head: () => ({ meta: [
    { title: "Voice Assistant — DermaVision AI" },
    { name: "description", content: "Hands-free voice interaction in your local language." },
  ]}),
  component: VoicePage,
});

type Msg = { role: "user" | "assistant"; text: string };

const sampleReplies = [
  "I understand. Could you describe the color of the spot?",
  "Got it. How long has the lesion been present?",
  "Based on what you've described, I recommend an AI scan from the Scan page for an initial risk reading.",
  "If the spot has changed in size, shape, or color recently, please consult a dermatologist.",
];

function VoicePage() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", text: "Namaste! I'm your DermaVision voice assistant. Tap the mic and tell me about your skin concern." },
  ]);
  const recRef = useRef<any>(null);
  const supported = typeof window !== "undefined" && (("webkitSpeechRecognition" in window) || ("SpeechRecognition" in window));

  useEffect(() => {
    if (!supported) return;
    const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const rec = new SR();
    rec.continuous = false; rec.interimResults = true; rec.lang = "en-IN";
    rec.onresult = (e: any) => {
      let t = "";
      for (let i = e.resultIndex; i < e.results.length; i++) t += e.results[i][0].transcript;
      setTranscript(t);
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
  }, [supported]);

  const toggle = () => {
    if (!supported) {
      // demo fallback
      setListening(true);
      setTimeout(() => {
        const demo = "I have a dark mole on my arm that became larger.";
        setTranscript(demo);
        setListening(false);
        send(demo);
      }, 1500);
      return;
    }
    if (listening) { recRef.current?.stop(); setListening(false); }
    else { setTranscript(""); recRef.current?.start(); setListening(true); }
  };

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages(m => [...m, { role: "user", text }]);
    const reply = sampleReplies[Math.floor(Math.random() * sampleReplies.length)];
    setTimeout(() => {
      setMessages(m => [...m, { role: "assistant", text: reply }]);
      try {
        const u = new SpeechSynthesisUtterance(reply);
        u.lang = "en-IN";
        window.speechSynthesis?.speak(u);
      } catch {}
    }, 600);
    setTranscript("");
  };

  useEffect(() => {
    if (!listening && transcript) send(transcript);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listening]);

  return (
    <PageShell>
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <Badge variant="secondary" className="mb-3">Accessibility</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Voice Assistant</h1>
        <p className="mt-2 text-muted-foreground">Hands-free skin health support — perfect for elderly users and rural patients.</p>

        <Card className="mt-8 p-8 border-border/60 bg-gradient-soft text-center">
          <div className="mx-auto relative">
            <button
              onClick={toggle}
              className={`mx-auto h-32 w-32 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-glow transition-transform hover:scale-105 ${listening ? "animate-pulse-glow" : ""}`}
              aria-label={listening ? "Stop listening" : "Start listening"}
            >
              {listening ? <MicOff className="h-12 w-12" /> : <Mic className="h-12 w-12" />}
            </button>
          </div>
          <p className="mt-6 font-medium">{listening ? "Listening…" : "Tap to speak"}</p>
          <p className="text-sm text-muted-foreground mt-1">{transcript || "Say something like, 'I have a dark spot on my hand.'"}</p>
          {!supported && <p className="text-xs text-warning mt-3">Browser speech API unavailable — running in demo mode.</p>}
        </Card>

        <Card className="mt-6 border-border/60 overflow-hidden">
          <div className="p-4 border-b border-border/60 flex items-center justify-between">
            <div className="font-semibold">Conversation</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground"><Volume2 className="h-3 w-3" /> Voice replies enabled</div>
          </div>
          <div className="p-4 space-y-3 max-h-96 overflow-auto">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                  m.role === "user" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-secondary rounded-bl-sm"
                }`}>{m.text}</div>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </PageShell>
  );
}
