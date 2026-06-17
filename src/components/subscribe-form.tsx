"use client";

import * as React from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";

import { subscribeAction, type SubscribeState } from "@/actions/subscribe";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const initialState: SubscribeState = { status: "idle", message: "" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="animate-spin" /> Sending…
        </>
      ) : (
        <>
          <Sparkles /> Get my free toolkit
        </>
      )}
    </Button>
  );
}

export function SubscribeForm({ className }: { className?: string }) {
  const [state, formAction] = useActionState(subscribeAction, initialState);
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref") ?? "";

  if (state.status === "success") {
    return (
      <div
        className={cn(
          "flex flex-col items-center gap-3 rounded-xl border border-primary/30 bg-accent/40 p-6 text-center",
          className
        )}
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 className="h-10 w-10 text-primary" />
        <p className="text-lg font-semibold">Check your inbox 📬</p>
        <p className="text-sm text-muted-foreground">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className={cn("w-full", className)}
      noValidate
      aria-describedby="subscribe-status"
    >
      {/* Honeypot — visually hidden, kept out of the tab order. */}
      <div aria-hidden className="absolute left-[-9999px]" tabIndex={-1}>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" autoComplete="off" tabIndex={-1} />
      </div>

      <input type="hidden" name="referredBy" value={ref} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Ada Lovelace"
            autoComplete="name"
            required
            aria-invalid={!!state.errors?.name}
          />
          {state.errors?.name && (
            <p className="text-xs text-destructive">{state.errors.name}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            aria-invalid={!!state.errors?.email}
          />
          {state.errors?.email && (
            <p className="text-xs text-destructive">{state.errors.email}</p>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row">
        <SubmitButton />
        <p className="text-xs text-muted-foreground">
          No spam. Unsubscribe anytime. We respect your privacy.
        </p>
      </div>

      <p
        id="subscribe-status"
        aria-live="polite"
        className={cn(
          "mt-3 text-sm",
          state.status === "error" ? "text-destructive" : "sr-only"
        )}
      >
        {state.status === "error" ? state.message : ""}
      </p>
    </form>
  );
}
