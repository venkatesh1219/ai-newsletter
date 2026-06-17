import { Reveal } from "@/components/motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const faqs = [
  {
    q: "Is the newsletter really free?",
    a: "Yes — 100% free, forever. We may occasionally feature sponsors or relevant products, but the core newsletter and your toolkit cost nothing.",
  },
  {
    q: "How often will I hear from you?",
    a: "Once a week, every week. One focused issue you can read in about 5 minutes. No daily spam, no surprise blasts.",
  },
  {
    q: "What's in the free toolkit?",
    a: "100 curated AI tools, 500 ready-to-use ChatGPT prompts, and 50 AI side-hustle ideas — delivered the moment you confirm your email.",
  },
  {
    q: "Why do I need to confirm my email?",
    a: "We use double opt-in to keep our list clean and respect your inbox. It also protects you: nobody can sign you up without access to your email.",
  },
  {
    q: "Can I unsubscribe anytime?",
    a: "Absolutely. Every email has a one-click unsubscribe link. We never sell or share your data with anyone.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28" aria-labelledby="faq-heading">
      <div className="container max-w-3xl">
        <Reveal>
          <div className="text-center">
            <h2 id="faq-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently asked <span className="text-gradient">questions</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Everything you might want to know before subscribing.
            </p>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <Accordion type="single" collapsible className="mt-10 w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
