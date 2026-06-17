import { Check, Gift } from "lucide-react";

import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";

const includes = [
  "100 hand-picked AI tools, sorted by use case",
  "500 battle-tested ChatGPT prompts you can copy today",
  "50 AI side-hustle ideas with revenue potential",
  "Bonus: a starter automation workflow library",
];

export function LeadMagnet() {
  return (
    <section className="py-20 md:py-28" aria-labelledby="leadmagnet-heading">
      <div className="container">
        <div className="overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/10 via-background to-fuchsia-500/10 p-8 md:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground">
                  <Gift className="h-4 w-4" /> Free instant download
                </span>
                <h2
                  id="leadmagnet-heading"
                  className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl"
                >
                  100 AI Tools + 500 Prompts + 50 Side Hustles
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  The exact toolkit our 12,000+ readers use to build, automate, and earn with AI —
                  yours free the moment you confirm your email.
                </p>
                <Button asChild size="lg" className="mt-8">
                  <a href="#subscribe">Claim my free toolkit</a>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <ul className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm">
                {includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
