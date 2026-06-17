import { Suspense } from "react";

import { Reveal } from "@/components/motion";
import { SubscribeForm } from "@/components/subscribe-form";
import { SITE } from "@/lib/constants";

export function CTA() {
  return (
    <section className="py-20 md:py-28" aria-labelledby="cta-heading">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground md:px-14 md:py-20">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-10" />
          <Reveal>
            <h2 id="cta-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Join 12,000+ builders getting the AI edge
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
              Subscribe free and unlock {SITE.leadMagnet} — instantly.
            </p>
          </Reveal>

          <Reveal delay={1}>
            <div className="mx-auto mt-10 max-w-xl rounded-2xl bg-background p-6 text-left text-foreground shadow-2xl">
              <Suspense fallback={<div className="h-32" />}>
                <SubscribeForm />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
