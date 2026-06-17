import { NextRequest, NextResponse } from "next/server";
import { verifySubscriber } from "@/lib/verify-subscriber";
import { getBaseUrl } from "@/lib/utils";

export const runtime = "nodejs";

/**
 * GET /api/verify?token=...
 * Verifies the subscriber and redirects to the thank-you page on success,
 * or back to the homepage with an error flag on failure. The /verify page
 * is the primary, user-facing entry point; this route exists for clients
 * that prefer a redirect-based flow.
 */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") ?? "";
  const result = await verifySubscriber(token);
  const base = getBaseUrl();

  if (result.status === "invalid") {
    return NextResponse.redirect(`${base}/verify?status=invalid`);
  }

  return NextResponse.redirect(
    `${base}/thank-you?code=${result.referralCode}`
  );
}
