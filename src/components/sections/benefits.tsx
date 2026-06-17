import { Bot, Zap, DollarSign, TrendingUp, Clock, ShieldCheck } from "lucide-react";

import { Reveal, Stagger } from "@/components/motion";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: Bot,
    title: "Curated AI tools",
    body: "The 5 best new AI tools each week — vetted, ranked, and ready to use. Skip the hype, keep the signal.",
  },
  {
    icon: Zap,
    title: "Automation playbooks",
    body: "Copy-paste workflows for Zapier, Make, and n8n that save you hours every single week.",
  },
  {
    icon: DollarSign,
    title: "Side-hustle ideas",
    body: "Proven, AI-powered income streams with real revenue numbers and step-by-step launch guides.",
  },
  {
    icon: TrendingUp,
    title: "Marketing that converts",
    body: "Growth tactics, prompt frameworks, and funnels you can deploy the day you read them.",
  },
  {
    icon: Clock,
    title: "5-minute reads",
    body: "Tight, skimmable issues. Maximum insight, minimum fluff — respect for your inbox and your time.",
  },
  {
    icon: ShieldCheck,
    title: "Zero spam, ever",
    body: "Double opt-in only, one-click unsubscribe, and your data is never sold. Period.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="py-20 md:py-28" aria-labelledby="benefits-heading">
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="benefits-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to <span className="text-gradient">stay ahead</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              One newsletter at the intersection of AI, automation, income, and marketing.
            </p>
          </div>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <Reveal as="div" key={b.title}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardContent className="space-y-3 p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <b.icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-lg font-semibold">{b.title}</h3>
                  <p className="text-sm text-muted-foreground">{b.body}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
