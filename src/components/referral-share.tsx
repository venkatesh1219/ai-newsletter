"use client";

import * as React from "react";
import { Check, Copy, Gift } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ReferralShare({ referralUrl }: { referralUrl: string }) {
  const [copied, setCopied] = React.useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked; ignore silently.
    }
  }

  return (
    <div className="rounded-2xl border bg-card p-6 text-left">
      <p className="flex items-center gap-2 font-semibold">
        <Gift className="h-5 w-5 text-primary" /> Share &amp; earn rewards
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        Invite a friend with your personal link. Refer 3 and unlock our premium prompt vault.
      </p>
      <div className="mt-4 flex gap-2">
        <Input readOnly value={referralUrl} aria-label="Your referral link" />
        <Button type="button" variant="outline" onClick={copy} aria-label="Copy referral link">
          {copied ? <Check className="text-primary" /> : <Copy />}
          <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        </Button>
      </div>
    </div>
  );
}
