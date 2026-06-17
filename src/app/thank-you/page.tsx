import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Download } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ReferralShare } from "@/components/referral-share";
import { getBaseUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "You're verified 🎉",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;
  const referralUrl = code ? `${getBaseUrl()}/?ref=${code}` : getBaseUrl();
  const downloadHref = code ? `/download?code=${code}` : "/download";

  return (
    <>
      <Navbar />
      <main className="container flex min-h-[75vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
          <CheckCircle2 className="h-9 w-9" />
        </span>
        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
          You&apos;re in! Your toolkit is ready 🎉
        </h1>
        <p className="mt-4 max-w-lg text-muted-foreground">
          Your email is confirmed. Download your free AI toolkit below — and keep an eye on
          your inbox for your first issue this week.
        </p>

        <Button asChild size="lg" className="mt-8">
          <Link href={downloadHref}>
            <Download /> Download my free toolkit
          </Link>
        </Button>

        <div className="mt-14 w-full max-w-md">
          <ReferralShare referralUrl={referralUrl} />
        </div>
      </main>
      <Footer />
    </>
  );
}
