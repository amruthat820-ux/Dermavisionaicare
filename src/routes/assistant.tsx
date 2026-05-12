import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/layout/PageShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Languages, Send, Sparkles, User } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/assistant")({
  head: () => ({ meta: [
    { title: "Multi-language Healthcare Assistant — DermaVision AI" },
    { name: "description", content: "Ask skin health questions in English, Hindi, or Kannada." },
  ]}),
  component: AssistantPage,
});

type Lang = "en" | "hi" | "kn";
const LANGS: { code: Lang; label: string; native: string }[] = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
];

const greetings: Record<Lang, string> = {
  en: "Hello! I'm your DermaVision health assistant. Ask me anything about skin health, scans, or care.",
  hi: "नमस्ते! मैं आपका डर्माविज़न स्वास्थ्य सहायक हूँ। त्वचा स्वास्थ्य से जुड़ा कोई भी प्रश्न पूछें।",
  kn: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಡರ್ಮಾವಿಷನ್ ಆರೋಗ್ಯ ಸಹಾಯಕ. ಚರ್ಮದ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಏನಾದರೂ ಕೇಳಿ.",
};

const samples: Record<Lang, string[]> = {
  en: ["What does ABCDE in skin cancer mean?", "How often should I scan moles?", "What sunscreen is best?", "Is my mole dangerous?"],
  hi: ["तिल कब खतरनाक होता है?", "धूप से कैसे बचें?", "कौन सा सनस्क्रीन अच्छा है?", "स्कैन कितनी बार करें?"],
  kn: ["ಮೋಲ್ ಯಾವಾಗ ಅಪಾಯಕಾರಿ?", "ಸನ್‌ಸ್ಕ್ರೀನ್ ಯಾವುದು ಉತ್ತಮ?", "ಸ್ಕ್ಯಾನ್ ಎಷ್ಟು ಬಾರಿ ಮಾಡಬೇಕು?", "ಚರ್ಮ ಕ್ಯಾನ್ಸರ್ ಹೇಗೆ ತಿಳಿಯುವುದು?"],
};

const replies: Record<Lang, string[]> = {
  en: [
    "ABCDE stands for Asymmetry, Border, Color, Diameter, and Evolving — five warning signs of melanoma. Watch any mole that meets two or more.",
    "For routine monitoring, scan suspicious moles every 3 months and any time you notice change.",
    "Use a broad-spectrum sunscreen of SPF 30+ with PA+++ rating. Apply 20 minutes before sun exposure and re-apply every 2 hours.",
  ],
  hi: [
    "त्वचा कैंसर के पाँच लक्षण: असममिति, सीमा, रंग, व्यास, और बदलाव। दो से अधिक होने पर डॉक्टर से मिलें।",
    "धूप में निकलने से 20 मिनट पहले SPF 30+ सनस्क्रीन लगाएँ और हर 2 घंटे में दोबारा लगाएँ।",
    "तिल अगर बढ़ रहा है, खुजली कर रहा है या रंग बदल रहा है, तो शीघ्र त्वचा रोग विशेषज्ञ से मिलें।",
  ],
  kn: [
    "ಚರ್ಮ ಕ್ಯಾನ್ಸರ್‌ನ ABCDE ಚಿಹ್ನೆಗಳು: ಅಸಮ, ಗಡಿ, ಬಣ್ಣ, ವ್ಯಾಸ, ಬದಲಾವಣೆ. ಎರಡಕ್ಕಿಂತ ಹೆಚ್ಚು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
    "ಸಂಶಯಾಸ್ಪದ ಮೋಲ್‌ಗಳನ್ನು ಪ್ರತಿ 3 ತಿಂಗಳಿಗೊಮ್ಮೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
    "SPF 30+ ಸನ್‌ಸ್ಕ್ರೀನ್ ಬಳಸಿ, ಪ್ರತಿ 2 ಗಂಟೆಗೊಮ್ಮೆ ಮತ್ತೊಮ್ಮೆ ಹಚ್ಚಿ.",
  ],
};

type Msg = { role: "user" | "assistant"; text: string };

function AssistantPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", text: greetings.en }]);

  const switchLang = (l: Lang) => {
    setLang(l);
    setMsgs([{ role: "assistant", text: greetings[l] }]);
  };

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs(m => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => {
      const r = replies[lang][Math.floor(Math.random() * replies[lang].length)];
      setMsgs(m => [...m, { role: "assistant", text: r }]);
    }, 500);
  };

  return (
    <PageShell>
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <Badge variant="secondary" className="mb-3">AI Chat</Badge>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Healthcare Assistant</h1>
        <p className="mt-2 text-muted-foreground">Skin health Q&A in your language.</p>

        <div className="mt-6 flex items-center gap-2 flex-wrap">
          <Languages className="h-4 w-4 text-muted-foreground" />
          {LANGS.map(l => (
            <button key={l.code} onClick={() => switchLang(l.code)}
              className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                lang === l.code ? "bg-primary text-primary-foreground border-primary shadow-glow" : "bg-card border-border hover:bg-secondary"
              }`}>{l.native}</button>
          ))}
        </div>

        <Card className="mt-6 border-border/60 overflow-hidden flex flex-col h-[60vh]">
          <div className="p-4 border-b border-border/60 flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-primary text-primary-foreground flex items-center justify-center shadow-glow">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">DermaVision Assistant</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1"><Sparkles className="h-3 w-3 text-primary" /> Powered by Lovable AI</div>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-4 space-y-3">
            {msgs.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}>
                {m.role === "assistant" && <div className="h-8 w-8 shrink-0 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center"><Bot className="h-4 w-4" /></div>}
                <div className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  m.role === "user" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-secondary rounded-bl-sm"
                }`}>{m.text}</div>
                {m.role === "user" && <div className="h-8 w-8 shrink-0 rounded-full bg-secondary flex items-center justify-center"><User className="h-4 w-4" /></div>}
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-border/60 space-y-3">
            <div className="flex gap-2 flex-wrap">
              {samples[lang].map(s => (
                <button key={s} onClick={() => send(s)} className="text-xs px-3 py-1.5 rounded-full bg-secondary hover:bg-accent transition-colors">{s}</button>
              ))}
            </div>
            <form onSubmit={e => { e.preventDefault(); send(input); }} className="flex gap-2">
              <Input value={input} onChange={e => setInput(e.target.value)} placeholder={lang === "hi" ? "अपना सवाल लिखें…" : lang === "kn" ? "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ…" : "Type your question…"} className="h-11" />
              <Button type="submit" className="bg-gradient-primary text-primary-foreground h-11"><Send className="h-4 w-4" /></Button>
            </form>
          </div>
        </Card>
      </section>
    </PageShell>
  );
}

