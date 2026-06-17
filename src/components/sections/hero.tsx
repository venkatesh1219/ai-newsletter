import { Suspense } from "react";
import { Star, Users, MailOpen } from "lucide-react";

import { Reveal } from "@/components/motion";
import { SubscribeForm } from "@/components/subscribe-form";
import { SITE, STATS } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="subscribe"
      className="relative overflow-hidden bg-grid"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="container py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent/50 px-4 py-1.5 text-sm font-medium text-accent-foreground">
              <Star className="h-4 w-4 fill-current" />
              Rated {STATS.rating} by {STATS.subscribers} builders
            </span>
          </Reveal>

          <Reveal delay={1}>
            <h1
              id="hero-heading"
              className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl"
            >
              The <span className="text-gradient">AI advantage</span>,
              <br className="hidden sm:block" /> delivered weekly.
            </h1>
          </Reveal>

          <Reveal delay={2}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              {SITE.description}
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="mx-auto mt-10 max-w-xl rounded-2xl border bg-card p-6 shadow-lg shadow-primary/5">
              <p className="mb-4 text-sm font-medium text-muted-foreground">
                🎁 Subscribe and instantly unlock:{" "}
                <span className="font-semibold text-foreground">{SITE.leadMagnet}</span>
              </p>
              <Suspense fallback={<div className="h-32" />}>
                <SubscribeForm />
              </Suspense>
            </div>
          </Reveal>

          <Reveal delay={4}>
            <dl className="mx-auto mt-12 flex max-w-lg flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                <dd>{STATS.subscribers} subscribers</dd>
              </div>
              <div className="flex items-center gap-2">
                <MailOpen className="h-4 w-4 text-primary" />
                <dd>{STATS.openRate} open rate</dd>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-primary" />
                <dd>{STATS.rating} average rating</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
