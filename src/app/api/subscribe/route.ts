import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/resend";
import { generateReferralCode, generateVerificationToken } from "@/lib/tokens";
import { getBaseUrl } from "@/lib/utils";
import { subscribeSchema } from "@/lib/validations";
import { verificationEmail } from "@/emails/verification-email";

export const runtime = "nodejs";

/**
 * JSON API alternative to the `subscribeAction` server action. Useful for
 * external integrations, embeds, or fetch-based clients.
 *
 * POST /api/subscribe  { name, email, referredBy? }
 */
export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = subscribeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const { name, email, referredBy } = parsed.data;

  try {
    const existing = await prisma.subscriber.findUnique({ where: { email } });

    if (existing?.verified) {
      return NextResponse.json(
        { ok: true, message: "Already subscribed." },
        { status: 200 }
      );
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

    return NextResponse.json(
      { ok: true, message: "Verification email sent." },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/subscribe]", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
