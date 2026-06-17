import { SITE } from "@/lib/constants";
import { emailLayout } from "./layout";

export function verificationEmail(args: { name: string; verifyUrl: string }) {
  const { name, verifyUrl } = args;
  const subject = "Confirm your subscription";

  const html = emailLayout({
    preview: "One click to confirm and unlock your free AI toolkit.",
    heading: `Confirm your subscription, ${escapeHtml(name)} 👋`,
    bodyHtml: `
      <p style="margin:0 0 14px 0;">You're one click away from joining <strong>${SITE.name}</strong> — and unlocking your free toolkit:</p>
      <p style="margin:0 0 14px 0;color:#6d28d9;font-weight:bold;">${SITE.leadMagnet}.</p>
      <p style="margin:0;">Tap the button below to confirm your email. This link expires in 24 hours.</p>
    `,
    cta: { label: "Confirm my email", url: verifyUrl },
    footerNote:
      "If you didn't request this, you can safely ignore this email and you won't be subscribed.",
  });

  const text = `Confirm your subscription, ${name}.

You're one click away from joining ${SITE.name} and unlocking: ${SITE.leadMagnet}.

Confirm your email: ${verifyUrl}

This link expires in 24 hours. If you didn't request this, ignore this email.`;

  return { subject, html, text };
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
