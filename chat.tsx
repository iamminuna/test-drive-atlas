import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Mic, Send, Sparkles, Plane, Hotel, Utensils, CloudSun, Wallet, Volume2,
} from "lucide-react";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "AI Chat · AtlasAI" }] }),
  component: Chat,
});

type Msg = {
  role: "user" | "assistant";
  text: string;
  agent?: string;
  chips?: string[];
  card?: React.ReactNode;
};

const seedMessages: Msg[] = [
  {
    role: "user",
    text: "I'm travelling to Japan for 7 days from Chennai. Budget ₹80,000. I love anime, photography and street food.",
  },
  {
    role: "assistant",
    agent: "Chief of Staff",
    text: "Excellent brief. I've dispatched Flight, Hotel, Food, and Activity agents. Here's a first pass — a 7-day Kyoto + Tokyo split that hits your budget with room to breathe.",
    chips: ["Optimize for photography", "More street food", "Add a day trip", "Cheaper hotels"],
    card: <PlanCard />,
  },
  {
    role: "user",
    text: "Love it. Can we lean more into anime spots?",
  },
  {
    role: "assistant",
    agent: "Activity Agent",
    text: "On it. Adding Toei Kyoto Studio Park, Kyoto International Manga Museum, and an evening at Akihabara arcade in Tokyo. Weather Agent flags rain Day 3 — moved outdoor shrine walk to Day 5.",
    chips: ["Book Studio Park", "Reserve Manga Museum", "Show alternates"],
  },
];

function PlanCard() {
  const rows = [
    { icon: Plane, label: "IndiGo 6E-1043 · CJB → KIX", meta: "₹22,400 · 8h 30m" },
    { icon: Hotel, label: "Nol Kyoto Sanjo · 4 nights", meta: "₹12,800 · 4.8★" },
    { icon: Hotel, label: "Nine Hours Shinjuku · 3 nights", meta: "₹9,600 · 4.5★" },
    { icon: Utensils, label: "14 curated food spots", meta: "Street + fine · veg options" },
    { icon: CloudSun, label: "Weather monitored", meta: "Rain alerts armed" },
    { icon: Wallet, label: "Budget forecast", meta: "₹74,800 of ₹80,000 · under" },
  ];
  return (
    <div className="mt-3 rounded-2xl border bg-card p-4 shadow-soft">
      <div className="mb-3 flex items-center justify-between">
        <div className="font-display text-lg">Kyoto + Tokyo · 7 days</div>
        <Badge variant="secondary" className="rounded-full">Draft plan</Badge>
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-3 rounded-xl border bg-secondary/40 p-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary"><r.icon className="h-4 w-4" /></div>
            <div className="flex-1 text-sm"><div className="font-medium">{r.label}</div><div className="text-xs text-muted-foreground">{r.meta}</div></div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <Button size="sm" className="rounded-full gradient-brand text-primary-foreground">Approve plan</Button>
        <Button size="sm" variant="outline" className="rounded-full">Refine</Button>
      </div>
    </div>
  );
}

function Chat() {
  const [messages, setMessages] = useState<Msg[]>(seedMessages);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  function send() {
    const t = input.trim();
    if (!t) return;
    setMessages((m) => [...m, { role: "user", text: t }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          agent: "Chief of Staff",
          text: "Coordinating with the swarm… I've flagged this to the Activity + Budget agents. Draft updates arriving in seconds.",
          chips: ["Show diff", "Undo", "See budget impact"],
        },
      ]);
    }, 700);
  }

  return (
    <AppShell>
      <div className="mx-auto flex h-[calc(100vh-4rem)] max-w-5xl flex-col p-6 lg:p-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <Badge variant="secondary" className="rounded-full"><Sparkles className="mr-1.5 h-3 w-3" /> Voice + Text</Badge>
            <h1 className="mt-2 font-display text-3xl">Talk to AtlasAI</h1>
          </div>
          <Button variant="outline" size="sm" className="rounded-full"><Volume2 className="mr-1.5 h-3.5 w-3.5" /> Voice output on</Button>
        </div>

        <Card className="flex flex-1 flex-col overflow-hidden shadow-soft">
          <div ref={scrollerRef} className="flex-1 space-y-6 overflow-y-auto p-6">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-2xl ${m.role === "user" ? "" : "w-full"}`}>
                  {m.role === "assistant" && (
                    <div className="mb-1.5 flex items-center gap-2 text-xs">
                      <div className="grid h-6 w-6 place-items-center rounded-full gradient-brand text-primary-foreground"><Sparkles className="h-3 w-3" /></div>
                      <span className="font-medium">{m.agent ?? "AtlasAI"}</span>
                      <span className="text-muted-foreground">· thinking with 4 agents</span>
                    </div>
                  )}
                  <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-soft ${
                      m.role === "user"
                        ? "gradient-brand text-primary-foreground"
                        : "bg-card border"
                    }`}
                  >
                    {m.text}
                    {m.card}
                  </div>
                  {m.chips && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.chips.map((c) => (
                        <button key={c} onClick={() => setInput(c)} className="rounded-full border bg-card px-3 py-1 text-xs text-muted-foreground transition hover:border-primary/40 hover:text-foreground">
                          {c}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Composer */}
          <CardContent className="border-t bg-secondary/30 p-4">
            <div className="flex items-end gap-2 rounded-2xl border bg-card p-2 shadow-soft">
              <button
                onClick={() => setListening((v) => !v)}
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition ${
                  listening ? "gradient-brand text-primary-foreground shadow-glow" : "bg-secondary text-foreground"
                }`}
              >
                <Mic className="h-4 w-4" />
              </button>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                rows={1}
                placeholder="Ask Atlas anything — 'find a cheaper hotel', 'add a photography spot'…"
                className="min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none"
              />
              <Button onClick={send} className="rounded-xl gradient-brand text-primary-foreground shadow-glow">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            {listening && (
              <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-destructive animate-pulse" /> Whisper is listening…
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
