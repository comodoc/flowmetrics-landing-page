import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  BarChart3,
  Sparkles,
  FileBarChart,
  Check,
  ArrowRight,
  Star,
  Zap,
} from "lucide-react";
import heroImage from "@/assets/hero-dashboard.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FlowMetrics — Marketing Analytics for B2B Teams" },
      {
        name: "description",
        content:
          "Real-time dashboards, AI-powered insights, and custom reports built for modern B2B marketing teams.",
      },
      { property: "og:title", content: "FlowMetrics — Marketing Analytics for B2B Teams" },
      {
        property: "og:description",
        content:
          "Real-time dashboards, AI-powered insights, and custom reports built for modern B2B marketing teams.",
      },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: BarChart3,
    title: "Real-time dashboards",
    description:
      "Monitor every campaign, channel, and conversion as it happens. Sub-second refresh, zero lag.",
  },
  {
    icon: Sparkles,
    title: "AI-powered insights",
    description:
      "Surface hidden patterns automatically. Get plain-language explanations of what's moving the needle.",
  },
  {
    icon: FileBarChart,
    title: "Custom reports",
    description:
      "Drag-and-drop builder with 80+ widgets. Schedule, share, and white-label in a few clicks.",
  },
];

const testimonials = [
  {
    quote:
      "FlowMetrics replaced four tools and a part-time analyst. Our pipeline visibility is finally honest.",
    name: "Sarah Chen",
    role: "VP Marketing, Lumen Cloud",
  },
  {
    quote:
      "The AI insights flagged a channel mix issue that was costing us $40k/month. Paid for itself in a week.",
    name: "Marcus Reyes",
    role: "Head of Growth, Northwind",
  },
  {
    quote:
      "Beautifully designed and genuinely fast. My team actually opens the dashboards now.",
    name: "Priya Anand",
    role: "Director of Demand Gen, Stackline",
  },
];

const tiers = [
  {
    name: "Starter",
    price: "49",
    description: "For small teams getting started.",
    features: ["Up to 5 seats", "10 dashboards", "Daily data refresh", "Email support"],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "149",
    description: "For scaling marketing teams.",
    features: [
      "Up to 25 seats",
      "Unlimited dashboards",
      "Real-time refresh",
      "AI insights",
      "Priority support",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations with advanced needs.",
    features: [
      "Unlimited seats",
      "Custom data pipelines",
      "SSO & advanced security",
      "Dedicated CSM",
      "SLA & onboarding",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/50">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-[image:var(--gradient-primary)] flex items-center justify-center">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold tracking-tight text-lg">FlowMetrics</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-foreground transition-colors">Customers</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex">Sign in</Button>
            <Button variant="hero" size="sm">Get started</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--gradient-hero)" }}
          aria-hidden
        />
        <div className="absolute inset-x-0 top-0 -z-10 h-[600px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,oklch(0.7_0.18_250/0.25),transparent_60%)]" />
        </div>

        <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-4 py-1.5 text-xs font-medium text-muted-foreground mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              New: AI-powered anomaly detection
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]">
              Marketing analytics,{" "}
              <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
                without the noise.
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              FlowMetrics gives B2B marketing teams real-time dashboards, AI insights, and reports
              that actually answer the question — in seconds.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button variant="hero" size="xl">
                Start 14-day free trial
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="soft" size="xl">
                Book a demo
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              No credit card required · Cancel anytime
            </p>
          </div>

          <div className="mt-16 lg:mt-20 relative">
            <div
              className="absolute -inset-4 rounded-3xl bg-[image:var(--gradient-primary)] opacity-20 blur-3xl"
              aria-hidden
            />
            <div
              className="relative rounded-2xl overflow-hidden border border-border"
              style={{ boxShadow: "var(--shadow-elegant)" }}
            >
              <img
                src={heroImage}
                alt="FlowMetrics analytics dashboard"
                width={1536}
                height={1024}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Logos / social proof bar */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
            Trusted by 2,000+ marketing teams
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-60">
            {["Lumen", "Northwind", "Stackline", "Vertex", "Helix", "Atlas"].map((name) => (
              <span key={name} className="text-xl font-semibold tracking-tight text-foreground/70">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm font-medium text-primary mb-3">Built for marketers</p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
              Everything you need. Nothing you don't.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Three core capabilities, obsessively refined for the way modern teams actually work.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <Card
                key={f.title}
                className="p-8 border-border/60 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 bg-card"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="h-12 w-12 rounded-xl bg-accent flex items-center justify-center mb-6">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 lg:py-32 bg-muted/30 border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm font-medium text-primary mb-3">Loved by teams</p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
              The dashboard your team will actually use.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card
                key={t.name}
                className="p-8 border-border/60 bg-card flex flex-col"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed flex-1">"{t.quote}"</p>
                <div className="mt-6 pt-6 border-t border-border/60">
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-sm font-medium text-primary mb-3">Pricing</p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
              Simple plans that scale with you.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Start free. Upgrade when your data does.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {tiers.map((tier) => (
              <Card
                key={tier.name}
                className={`p-8 flex flex-col relative ${
                  tier.highlighted
                    ? "border-primary/40 bg-card scale-[1.02]"
                    : "border-border/60 bg-card"
                }`}
                style={{
                  boxShadow: tier.highlighted ? "var(--shadow-elegant)" : "var(--shadow-card)",
                }}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[image:var(--gradient-primary)] text-primary-foreground text-xs font-medium">
                    Most popular
                  </div>
                )}
                <h3 className="text-lg font-semibold">{tier.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{tier.description}</p>
                <div className="mt-6 mb-6">
                  <span className="text-5xl font-semibold tracking-tight">
                    {tier.price === "Custom" ? "Custom" : `$${tier.price}`}
                  </span>
                  {tier.price !== "Custom" && (
                    <span className="text-muted-foreground ml-1">/mo</span>
                  )}
                </div>
                <Button variant={tier.highlighted ? "hero" : "soft"} size="lg" className="w-full">
                  {tier.cta}
                </Button>
                <ul className="mt-8 space-y-3 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <div
            className="relative overflow-hidden rounded-3xl p-12 lg:p-20 text-center"
            style={{
              background: "var(--gradient-primary)",
              boxShadow: "var(--shadow-elegant)",
            }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,white/20,transparent_50%)] opacity-30" />
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-primary-foreground">
                See your marketing data
                <br />
                in a whole new light.
              </h2>
              <p className="mt-6 text-lg text-primary-foreground/80 max-w-xl mx-auto">
                Join 2,000+ B2B marketing teams who switched to FlowMetrics. Free for 14 days.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button
                  size="xl"
                  className="bg-background text-foreground hover:bg-background/90 shadow-lg"
                >
                  Start free trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  size="xl"
                  variant="ghost"
                  className="text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Talk to sales
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 py-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-[image:var(--gradient-primary)] flex items-center justify-center">
              <Zap className="h-3 w-3 text-primary-foreground" />
            </div>
            <span className="font-semibold text-sm">FlowMetrics</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} FlowMetrics, Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
