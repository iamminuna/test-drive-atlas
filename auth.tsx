import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Compass, Mail, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in · AtlasAI" }, { name: "description", content: "Sign in to your AI travel command center." }] }),
  component: Auth,
});

function Auth() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 500);
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left · brand */}
      <div className="relative hidden overflow-hidden gradient-hero lg:block">
        <div className="absolute inset-0 map-grid opacity-70" />
        <div className="relative flex h-full flex-col justify-between p-10">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-2xl gradient-brand shadow-glow">
              <Compass className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <div className="font-display text-2xl leading-none">AtlasAI</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Chief of Staff</div>
            </div>
          </Link>
          <div>
            <h1 className="font-display text-5xl leading-tight">
              Every trip,<br />
              <span className="italic text-gradient">orchestrated.</span>
            </h1>
            <p className="mt-4 max-w-md text-muted-foreground">
              Ten AI agents. One shared brain. Coordinated by a Chief of Staff who never sleeps.
            </p>
            <div className="mt-8 flex gap-3">
              {["Flight", "Hotel", "Food", "Weather", "Budget"].map((a) => (
                <div key={a} className="glass rounded-full px-4 py-2 text-xs font-medium">{a} Agent</div>
              ))}
            </div>
          </div>
          <div className="text-xs text-muted-foreground">© 2026 AtlasAI</div>
        </div>
      </div>

      {/* Right · form */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link to="/" className="flex items-center gap-2">
              <div className="grid h-10 w-10 place-items-center rounded-2xl gradient-brand"><Compass className="h-5 w-5 text-primary-foreground" /></div>
              <div className="font-display text-2xl">AtlasAI</div>
            </Link>
          </div>

          <Tabs defaultValue="signin">
            <TabsList className="grid w-full grid-cols-2 rounded-full">
              <TabsTrigger value="signin" className="rounded-full">Sign in</TabsTrigger>
              <TabsTrigger value="signup" className="rounded-full">Create account</TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="mt-6">
              <h2 className="font-display text-3xl">Welcome back.</h2>
              <p className="mt-1 text-sm text-muted-foreground">Your agents have been busy while you were away.</p>
              <form onSubmit={submit} className="mt-6 space-y-4">
                <Field label="Email" icon={<Mail className="h-4 w-4" />}><Input type="email" placeholder="you@atlas.ai" required className="pl-10" defaultValue="arjun@atlas.ai" /></Field>
                <Field label="Password" icon={<Lock className="h-4 w-4" />}><Input type="password" placeholder="••••••••" required className="pl-10" defaultValue="password" /></Field>
                <Button type="submit" disabled={loading} className="w-full rounded-full gradient-brand text-primary-foreground shadow-glow">
                  {loading ? "Signing in…" : (<>Continue <ArrowRight className="ml-2 h-4 w-4" /></>)}
                </Button>
              </form>
              <Divider />
              <GoogleButton onClick={() => navigate({ to: "/dashboard" })} />
            </TabsContent>

            <TabsContent value="signup" className="mt-6">
              <h2 className="font-display text-3xl">Start your journey.</h2>
              <p className="mt-1 text-sm text-muted-foreground">Meet your travel Chief of Staff.</p>
              <form onSubmit={submit} className="mt-6 space-y-4">
                <Field label="Name"><Input placeholder="Arjun Ramesh" required /></Field>
                <Field label="Email" icon={<Mail className="h-4 w-4" />}><Input type="email" placeholder="you@atlas.ai" required className="pl-10" /></Field>
                <Field label="Password" icon={<Lock className="h-4 w-4" />}><Input type="password" placeholder="Create a password" required className="pl-10" /></Field>
                <Button type="submit" disabled={loading} className="w-full rounded-full gradient-brand text-primary-foreground shadow-glow">
                  {loading ? "Creating…" : (<>Create account <ArrowRight className="ml-2 h-4 w-4" /></>)}
                </Button>
              </form>
              <Divider />
              <GoogleButton onClick={() => navigate({ to: "/dashboard" })} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function Field({ label, icon, children }: { label: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <Label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</Label>
      <div className="relative">
        {icon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>}
        {children}
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
      <div className="h-px flex-1 bg-border" /> OR <div className="h-px flex-1 bg-border" />
    </div>
  );
}

function GoogleButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="outline" onClick={onClick} className="w-full rounded-full">
      <svg className="mr-2 h-4 w-4" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.5 2.4 30.1 0 24 0 14.6 0 6.6 5.4 2.7 13.2l7.8 6C12.5 13 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.6H24v9h12.7c-.6 3-2.4 5.5-5.1 7.2l7.8 6c4.6-4.2 7.1-10.5 7.1-17.6z"/><path fill="#FBBC05" d="M10.5 28.8c-.5-1.5-.8-3.1-.8-4.8s.3-3.3.8-4.8l-7.8-6C1 16.3 0 20 0 24s1 7.7 2.7 10.8l7.8-6z"/><path fill="#34A853" d="M24 48c6.1 0 11.3-2 15-5.5l-7.8-6c-2.1 1.4-4.8 2.3-7.2 2.3-6.3 0-11.5-3.5-13.5-9.3l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>
      Continue with Google
    </Button>
  );
}
