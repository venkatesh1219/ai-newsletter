import type { Metadata } from "next";
import Link from "next/link";
import { Download, Lock, FileText, Sparkles, DollarSign } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Your AI Toolkit",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const resources = [
  {
    icon: Sparkles,
    title: "100 Free AI Tools",
    desc: "Categorized, ranked, and linked. Updated quarterly.",
    href: "/downloads/100-ai-tools.pdf",
  },
  {
    icon: FileText,
    title: "500 ChatGPT Prompts",
    desc: "Copy-paste prompts for writing, marketing, code, and research.",
    href: "/downloads/500-chatgpt-prompts.pdf",
  },
  {
    icon: DollarSign,
    title: "50 AI Side-Hustle Ideas",
    desc: "Each with revenue potential, tools, and a launch checklist.",
    href: "/downloads/50-ai-side-hustles.pdf",
  },
];

/** Returns true if the referral code belongs to a verified subscriber. */
async function isUnlocked(code?: string): Promise<boolean> {
  if (!code) return false;
  const subscriber = await prisma.subscriber.findUnique({
    where: { referralCode: code.toUpperCase() },
    select: { verified: true },
  });
  return Boolean(subscriber?.verified);
}

export default async function DownloadPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;
  const unlocked = await isUnlocked(code);

  if (!unlocked) {
    return (
      <>
        <Navbar />
        <main className="container flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Lock className="h-8 w-8" />
          </span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight">This download is locked</h1>
          <p className="mt-3 max-w-md text-muted-foreground">
            The toolkit unlocks after you confirm your email. Subscribe free and click the
            link we send you to get instant access.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/#subscribe">Subscribe to unlock</Link>
          </Button>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="container py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Your <span className="text-gradient">AI Toolkit</span> is unlocked 🔓
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Grab everything below. Bookmark this page — your link stays valid.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
          {resources.map((r) => (
            <Card key={r.title} className="flex flex-col">
              <CardContent className="flex flex-1 flex-col gap-3 p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <r.icon className="h-6 w-6" />
                </span>
                <h2 className="text-lg font-semibold">{r.title}</h2>
                <p className="flex-1 text-sm text-muted-foreground">{r.desc}</p>
                <Button asChild variant="outline" className="mt-2 w-full">
                  <a href={r.href} download>
                    <Download /> Download
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
