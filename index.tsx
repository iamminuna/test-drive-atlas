import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Compass, Plane, Hotel, Utensils, Camera, CloudSun, Train, Wallet,
  Shield, Luggage, Brain, ArrowRight, PlayCircle, Sparkles, MapPin,
  Star, CheckCircle2, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  component: Landing,
});

const agentCards = [
  { icon: Brain, name: "Chief of Staff", desc: "Coordinates every other agent." },
  { icon: Plane, name: "Flight Agent", desc: "Fares, alternates, delays." },
  { icon: Hotel, name: "Hotel Agent", desc: "Budget, location, amenities, ratings." },
  { icon: Utensils, name: "Food Agent", desc: "Local, vegan, halal, fine dining." },
  { icon: Camera, name: "Activity Agent", desc: "Hidden gems, not tourist traps." },
  { icon: CloudSun, name: "Weather Agent", desc: "Monitors sky, adapts your day." },
  { icon: Train, name: "Transport Agent", desc: "Metro, taxi, walk, rent." },
  { icon: Wallet, name: "Budget Agent", desc: "Tracks & optimizes spend." },
  { icon: Shield, name: "Safety Agent", desc: "Advisories, hospitals, safe routes." },
  { icon: Luggage, name: "Packing Agent", desc: "Smart lists by weather & plan." },
];

const features = [
  { title: "Multi-agent orchestration", body: "10 specialized agents plan, monitor, and adapt in parallel — coordinated by a Chief of Staff." },
  { title: "Proactive automation", body: "Flight delayed? Airport transfer, hotel, and dinner rebook themselves. You just get a summary." },
  { title: "Voice-first conversations", body: "Talk to AtlasAI like a real assistant. Whisper-powered transcription, natural back-and-forth." },
  { title: "Dynamic itineraries", body: "Rain, closures, better spots nearby — your day rewrites itself with your budget intact." },
  { title: "Travel Health Score", body: "A single 0–100 signal for how well-balanced your trip is. Improve with one tap." },
  { title: "Safety net", body: "Nearby hospitals, embassy contacts, translated emergency phrases — one screen away." },
];

const steps = [
  { n: "01", title: "Tell AtlasAI your trip", body: "Destination, dates, budget, interests. Type or speak." },
  { n: "02", title: "Agents get to work", body: "Flights, hotels, food, activities — planned in parallel, cross-checked." },
  { n: "03", title: "Approve the plan", body: "Review a beautiful itinerary. Swap anything with one line." },
  { n: "04", title: "Travel — we handle the rest", body: "Weather shifts, delays, closures. Agents adapt in real time." },
];

const testimonials = [
  { name: "Priya S.", role: "Product Designer · Bangalore", body: "Felt like having a chief of staff for my Bali trip. It rebooked my ferry before I even saw the storm alert." },
  { name: "Marc L.", role: "Photographer · Paris", body: "The Activity Agent found sunrise spots locals wouldn't share. My Kyoto reel went viral." },
  { name: "Aiko T.", role: "Founder · Tokyo", body: "Budget agent saved me $340 on a 5-day Lisbon trip. It just… does the thinking for you." },
];

function Landing() {
  return (
    <div className="relative overflow-hidden">
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-2xl gradient-brand shadow-glow">
              <Compass className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <div className="font-display text-2xl leading-none">AtlasAI</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Chief of Staff</div>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <a href="#agents" className="hover:text-foreground">Agents</a>
            <a href="#stories" className="hover:text-foreground">Stories</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/auth"><Button variant="ghost" className="rounded-full">Sign in</Button></Link>
            <Link to="/dashboard"><Button className="rounded-full gradient-brand text-primary-foreground shadow-glow">Open App</Button></Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-screen gradient-hero">
        <div className="absolute inset-0 map-grid opacity-60" />
        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pt-24 text-center">
          <Badge className="mb-6 rounded-full border-primary/20 bg-white/70 px-4 py-1.5 text-primary shadow-soft backdrop-blur">
            <Sparkles className="mr-2 h-3.5 w-3.5" /> Powered by OpenSwarm · 10 agents in orchestra
          </Badge>
          <h1 className="font-display text-6xl leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
            Your AI Travel
            <br />
            <span className="text-gradient italic">Chief of Staff.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Plan, optimize, and manage every moment of your journey with a team of intelligent agents
            that work together to create the perfect travel experience.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/planner">
              <Button size="lg" className="rounded-full gradient-brand px-7 py-6 text-base text-primary-foreground shadow-glow">
                Start Planning <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="rounded-full border-2 bg-white/70 px-7 py-6 text-base backdrop-blur">
              <PlayCircle className="mr-2 h-4 w-4" /> Watch Demo
            </Button>
          </div>

          {/* Floating preview */}
          <div className="relative mt-16 w-full max-w-5xl">
            <div className="glass rounded-3xl p-4 shadow-glow">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border bg-card p-5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> KYOTO · JAPAN</div>
                  <div className="mt-3 font-display text-3xl">7 days</div>
                  <div className="text-sm text-muted-foreground">₹80,000 · Aug 14 – 21</div>
                  <div className="mt-4 flex items-center gap-2 text-sm text-emerald-foreground">
                    <CheckCircle2 className="h-4 w-4 text-emerald" /> Itinerary ready
                  </div>
                </div>
                <div className="rounded-2xl border bg-card p-5">
                  <div className="text-xs text-muted-foreground">TRAVEL HEALTH</div>
                  <div className="mt-3 font-display text-5xl text-gradient">87</div>
                  <div className="text-sm text-muted-foreground">Balanced · well-paced · under budget</div>
                </div>
                <div className="rounded-2xl border bg-card p-5">
                  <div className="text-xs text-muted-foreground">AGENTS LIVE</div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="relative">
                      <div className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald/40" />
                      <div className="relative h-3 w-3 rounded-full bg-emerald" />
                    </div>
                    <div className="font-medium">4 working · 5 complete · 1 waiting</div>
                  </div>
                  <div className="mt-3 text-sm text-muted-foreground">Weather · Flight · Food · Activity</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="rounded-full">Why AtlasAI</Badge>
          <h2 className="mt-4 font-display text-5xl">Not a chatbot. A <span className="italic text-gradient">command center.</span></h2>
          <p className="mt-4 text-muted-foreground">Every screen reinforces that a team of AI specialists is orchestrating your trip in real time.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="group rounded-2xl border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-secondary/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="rounded-full">How it works</Badge>
            <h2 className="mt-4 font-display text-5xl">From an idea to a <span className="italic text-gradient">flawless trip.</span></h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border bg-card p-6 shadow-soft">
                <div className="font-display text-4xl text-gradient">{s.n}</div>
                <div className="mt-3 font-semibold">{s.title}</div>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agents */}
      <section id="agents" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="rounded-full">Meet your agents</Badge>
          <h2 className="mt-4 font-display text-5xl">A specialist for <span className="italic text-gradient">every moment.</span></h2>
          <p className="mt-4 text-muted-foreground">Ten AI agents. One shared brain. Fully coordinated.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {agentCards.map((a) => (
            <div key={a.name} className="group relative overflow-hidden rounded-2xl border bg-card p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
              <div className="grid h-11 w-11 place-items-center rounded-xl gradient-brand text-primary-foreground shadow-glow">
                <a.icon className="h-5 w-5" />
              </div>
              <div className="mt-4 font-semibold">{a.name}</div>
              <div className="mt-1 text-xs text-muted-foreground">{a.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="stories" className="bg-secondary/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="rounded-full">Loved by travelers</Badge>
            <h2 className="mt-4 font-display text-5xl">Trip after trip, <span className="italic text-gradient">handled.</span></h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border bg-card p-6 shadow-soft">
                <div className="flex gap-0.5 text-sunset">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-4 text-sm leading-relaxed">"{t.body}"</p>
                <div className="mt-4 border-t pt-4">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-3xl gradient-brand p-12 text-center text-primary-foreground shadow-glow">
          <div className="absolute inset-0 map-grid opacity-20" />
          <div className="relative">
            <h2 className="font-display text-5xl">Where to next?</h2>
            <p className="mx-auto mt-3 max-w-xl opacity-90">Let a team of AI specialists plan, watch, and adapt your journey — while you enjoy it.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/planner"><Button size="lg" className="rounded-full bg-white text-primary hover:bg-white/90">Start Planning</Button></Link>
              <Link to="/dashboard"><Button size="lg" variant="outline" className="rounded-full border-white/40 bg-transparent text-primary-foreground hover:bg-white/10">Open Dashboard</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-lg gradient-brand"><Compass className="h-3.5 w-3.5 text-primary-foreground" /></div>
            © 2026 AtlasAI · Your AI Travel Chief of Staff
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
