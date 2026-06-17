import { SITE } from "@/lib/constants";
import { emailLayout } from "./layout";

export function welcomeEmail(args: {
  name: string;
  downloadUrl: string;
  referralUrl: string;
}) {
  const { name, downloadUrl, referralUrl } = args;
  const subject = "Your AI Toolkit Is Ready";

  const html = emailLayout({
    preview: "You're verified — here's your free AI toolkit + prompts + side hustles.",
    heading: `You're in, ${escapeHtml(name)}! 🎉`,
    bodyHtml: `
      <p style="margin:0 0 14px 0;">Your email is confirmed and your free toolkit is ready to download:</p>
      <p style="margin:0 0 14px 0;color:#6d28d9;font-weight:bold;">${SITE.leadMagnet}.</p>
      <p style="margin:0 0 6px 0;">Click below to grab it instantly. Expect your first issue this week.</p>
    `,
    cta: { label: "Download my toolkit", url: downloadUrl },
    footerNote: `Love it? Share your link and earn rewards: ${referralUrl}`,
  });

  const text = `You're in, ${name}!

Your email is confirmed. Download your free toolkit (${SITE.leadMagnet}):
${downloadUrl}

Share your referral link and earn rewards: ${referralUrl}

— The ${SITE.name} team`;

  return { subject, html, text };
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
