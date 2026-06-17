import { ArrowRight } from "lucide-react";

import { Reveal, Stagger } from "@/components/motion";
import { Card, CardContent } from "@/components/ui/card";

const issues = [
  {
    tag: "AI Tools",
    title: "5 AI tools that replaced my $400/mo software stack",
    excerpt:
      "This week: a free Notion AI alternative, an open-source video editor, and the transcription tool beating Otter.",
  },
  {
    tag: "Automation",
    title: "The 12-minute workflow that books my meetings for me",
    excerpt:
      "A Make.com recipe that turns inbound emails into qualified, scheduled calls — fully on autopilot.",
  },
  {
    tag: "Side Hustles",
    title: "How a reader made $3,100 with an AI faceless YouTube channel",
    excerpt:
      "The exact niche, tools, and posting cadence — plus the prompt pack that scripts every video.",
  },
];

export function NewsletterPreview() {
  return (
    <section id="preview" className="py-20 md:py-28" aria-labelledby="preview-heading">
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="preview-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
              A peek inside <span className="text-gradient">recent issues</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Real headlines from the last few weeks. This is what lands in your inbox.
            </p>
          </div>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {issues.map((issue) => (
            <Reveal as="div" key={issue.title}>
              <Card className="group h-full cursor-default transition-shadow hover:shadow-md">
                <CardContent className="flex h-full flex-col gap-3 p-6">
                  <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    {issue.tag}
                  </span>
                  <h3 className="text-lg font-semibold leading-snug">{issue.title}</h3>
                  <p className="text-sm text-muted-foreground">{issue.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-primary">
                    Read in the archive
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
