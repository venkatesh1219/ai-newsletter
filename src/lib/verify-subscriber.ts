import "server-only";

import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/resend";
import { getBaseUrl } from "@/lib/utils";
import { welcomeEmail } from "@/emails/welcome-email";

export type VerifyResult =
  | { status: "verified"; name: string; referralCode: string }
  | { status: "already-verified"; name: string; referralCode: string }
  | { status: "invalid" };

/**
 * Marks a subscriber as verified given their verification token, sends the
 * welcome email (with lead-magnet download link), and clears the token so it
 * can't be reused. Idempotent: a token that's already been consumed but whose
 * subscriber is verified returns "already-verified" when re-presented via the
 * email field is not available — so an unknown token returns "invalid".
 */
export async function verifySubscriber(token: string): Promise<VerifyResult> {
  if (!token || token.length < 16) return { status: "invalid" };

  const subscriber = await prisma.subscriber.findUnique({
    where: { verificationToken: token },
  });

  if (!subscriber) return { status: "invalid" };

  if (subscriber.verified) {
    return {
      status: "already-verified",
      name: subscriber.name,
      referralCode: subscriber.referralCode,
    };
  }

  const updated = await prisma.subscriber.update({
    where: { id: subscriber.id },
    data: {
      verified: true,
      verifiedAt: new Date(),
      verificationToken: null,
    },
  });

  const base = getBaseUrl();
  const downloadUrl = `${base}/download?code=${updated.referralCode}`;
  const referralUrl = `${base}/?ref=${updated.referralCode}`;
  const { subject, html, text } = welcomeEmail({
    name: updated.name,
    downloadUrl,
    referralUrl,
  });

  // Don't fail verification if the welcome email bounces — log and continue.
  try {
    await sendEmail({ to: updated.email, subject, html, text });
  } catch (err) {
    console.error("[verifySubscriber] welcome email failed", err);
  }

  return {
    status: "verified",
    name: updated.name,
    referralCode: updated.referralCode,
  };
}
