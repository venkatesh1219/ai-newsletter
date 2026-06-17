import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { XCircle } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { verifySubscriber } from "@/lib/verify-subscriber";

export const metadata: Metadata = {
  title: "Verifying your email",
  robots: { index: false, follow: false },
};

// Always render dynamically — this page performs a DB write.
export const dynamic = "force-dynamic";

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; status?: string }>;
}) {
  const { token, status } = await searchParams;

  // The /api/verify redirect sends users here with ?status=invalid.
  if (!token && status !== "invalid") {
    redirect("/");
  }

  const result = token ? await verifySubscriber(token) : { status: "invalid" as const };

  // On success, hand off to the dedicated thank-you page (download unlocked there).
  if (result.status === "verified" || result.status === "already-verified") {
    redirect(`/thank-you?code=${result.referralCode}`);
  }

  return (
    <>
      <Navbar />
      <main className="container flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <XCircle className="h-9 w-9" />
        </span>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">
          This link is invalid or expired
        </h1>
        <p className="mt-3 max-w-md text-muted-foreground">
          The verification link may have already been used or is no longer valid. Sign up
          again and we&apos;ll send you a fresh confirmation email.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/#subscribe">Resend verification email</Link>
        </Button>
      </main>
      <Footer />
    </>
  );
}
