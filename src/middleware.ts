import { NextRequest, NextResponse } from "next/server";

/**
 * Protects the /admin route with HTTP Basic Auth. Credentials come from the
 * ADMIN_USERNAME / ADMIN_PASSWORD environment variables. Runs on the Edge.
 */
export function middleware(req: NextRequest) {
  const user = process.env.ADMIN_USERNAME;
  const pass = process.env.ADMIN_PASSWORD;

  // If credentials aren't configured, lock the dashboard down entirely.
  if (!user || !pass) {
    return new NextResponse("Admin not configured.", { status: 503 });
  }

  const auth = req.headers.get("authorization");

  if (auth) {
    const [scheme, encoded] = auth.split(" ");
    if (scheme === "Basic" && encoded) {
      const decoded = atob(encoded);
      const idx = decoded.indexOf(":");
      const providedUser = decoded.slice(0, idx);
      const providedPass = decoded.slice(idx + 1);

      if (safeEqual(providedUser, user) && safeEqual(providedPass, pass)) {
        return NextResponse.next();
      }
    }
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Admin Dashboard", charset="UTF-8"',
    },
  });
}

/** Constant-time string comparison to avoid timing attacks. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

export const config = {
  matcher: ["/admin/:path*"],
};
