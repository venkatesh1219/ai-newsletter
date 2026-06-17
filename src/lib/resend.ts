import { Resend } from "resend";

// A single Resend client. The API key is validated lazily so that local
// builds without email configured still succeed (emails simply no-op).
const apiKey = process.env.RESEND_API_KEY;

export const resend = apiKey ? new Resend(apiKey) : null;

export const EMAIL_FROM =
  process.env.EMAIL_FROM ?? "AI Toolkit <onboarding@resend.dev>";
export const EMAIL_REPLY_TO = process.env.EMAIL_REPLY_TO;

type SendArgs = {
  to: string;
  subject: string;
  html: string;
  text: string;
};

/**
 * Sends an email via Resend. If no API key is configured (e.g. local dev),
 * the email is logged to the console instead of throwing, so the signup
 * flow keeps working end-to-end during development.
 */
export async function sendEmail({ to, subject, html, text }: SendArgs) {
  if (!resend) {
    console.warn(
      `[email] RESEND_API_KEY not set — skipping send.\n  to: ${to}\n  subject: ${subject}`
    );
    return { skipped: true as const };
  }

  const { data, error } = await resend.emails.send({
    from: EMAIL_FROM,
    to,
    subject,
    html,
    text,
    ...(EMAIL_REPLY_TO ? { replyTo: EMAIL_REPLY_TO } : {}),
  });

  if (error) {
    throw new Error(`Resend error: ${error.message}`);
  }

  return { id: data?.id, skipped: false as const };
}
