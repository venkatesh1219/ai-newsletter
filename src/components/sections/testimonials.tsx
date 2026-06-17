import { Star } from "lucide-react";

import { Reveal, Stagger } from "@/components/motion";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote:
      "This is the only newsletter I open every single week. The automation playbooks alone have saved me 6+ hours.",
    name: "Jordan Mills",
    role: "Indie maker",
    initials: "JM",
  },
  {
    quote:
      "I launched my first AI side hustle from an idea in issue #14. It's now doing $2k/month. Genuinely life-changing.",
    name: "Priya Sharma",
    role: "Freelance marketer",
    initials: "PS",
  },
  {
    quote:
      "Zero fluff, all signal. It's like having a research team that filters the entire AI space down to what matters.",
    name: "Marcus Lee",
    role: "Startup founder",
    initials: "ML",
  },
];

export function Testimonials() {
  return (
    <section className="bg-muted/30 py-20 md:py-28" aria-labelledby="testimonials-heading">
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="testimonials-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Loved by <span className="text-gradient">12,000+ builders</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Don&apos;t take our word for it — here&apos;s what readers say.
            </p>
          </div>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Reveal as="div" key={t.name}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col gap-4 p-6">
                  <div className="flex gap-0.5 text-primary" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="flex-1 text-sm leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                      {t.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
