"use server";

import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/resend";
import { generateReferralCode, generateVerificationToken } from "@/lib/tokens";
import { getBaseUrl } from "@/lib/utils";
import { subscribeSchema } from "@/lib/validations";
import { verificationEmail } from "@/emails/verification-email";

export type SubscribeState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Record<string, string>;
};

/**
 * Server Action invoked by the subscribe form. Validates input, creates (or
 * resurrects) an unverified subscriber, generates a verification token, and
 * sends the double opt-in email.
 */
export async function subscribeAction(
  _prev: SubscribeState,
  formData: FormData
): Promise<SubscribeState> {
  const parsed = subscribeSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    referredBy: formData.get("referredBy") || undefined,
    company: formData.get("company") || undefined,
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] = errors[key] ?? issue.message;
    }
    return {
      status: "error",
      message: "Please fix the errors below.",
      errors,
    };
  }

  const { name, email, referredBy } = parsed.data;

  try {
    const existing = await prisma.subscriber.findUnique({ where: { email } });

    // Already verified -> short-circuit with a friendly message.
    if (existing?.verified) {
      return {
        status: "success",
        message: "You're already subscribed — check your inbox for your toolkit!",
      };
    }

    const verificationToken = generateVerificationToken();

    const subscriber = existing
      ? await prisma.subscriber.update({
          where: { email },
          data: { name, verificationToken, referredBy: existing.referredBy ?? referredBy },
        })
      : await prisma.subscriber.create({
          data: {
            name,
            email,
            verificationToken,
            referralCode: generateReferralCode(),
            referredBy,
          },
        });

    const verifyUrl = `${getBaseUrl()}/verify?token=${subscriber.verificationToken}`;
    const { subject, html, text } = verificationEmail({ name, verifyUrl });

    await sendEmail({ to: email, subject, html, text });

    return {
      status: "success",
      message: "Almost there! Check your inbox to confirm your email.",
    };
  } catch (err) {
    console.error("[subscribeAction]", err);
    return {
      status: "error",
      message: "Something went wrong on our end. Please try again in a moment.",
    };
  }
}
