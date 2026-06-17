import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses, and protects your personal data.`,
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="June 17, 2026">
      <p>
        This Privacy Policy explains how {SITE.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;)
        collects, uses, and protects your information when you subscribe to our newsletter
        and use our website.
      </p>

      <h2>Information we collect</h2>
      <p>When you subscribe, we collect:</p>
      <ul>
        <li>Your name</li>
        <li>Your email address</li>
        <li>A referral code (if you arrived via someone else&apos;s link)</li>
        <li>Basic, privacy-friendly analytics (page views via Vercel Analytics)</li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To send you the newsletter you signed up for</li>
        <li>To deliver your free toolkit and related resources</li>
        <li>To verify your email through double opt-in</li>
        <li>To understand, in aggregate, how our site is used</li>
      </ul>

      <h2>Double opt-in</h2>
      <p>
        We only add you to our list after you confirm your email address. This protects you
        from being subscribed without consent and keeps our list clean.
      </p>

      <h2>Email delivery</h2>
      <p>
        We use Resend to deliver transactional and newsletter emails. Your email address is
        shared with Resend solely to deliver these messages.
      </p>

      <h2>Data retention &amp; your rights</h2>
      <p>
        You can unsubscribe at any time using the link in any email, which removes you from
        all future sends. You may request deletion of your data by emailing us. We never sell
        or rent your personal data to third parties.
      </p>

      <h2>Cookies</h2>
      <p>
        We use only essential cookies and privacy-respecting analytics. We do not use
        third-party advertising trackers.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Reach out at{" "}
        <a href="mailto:privacy@yourdomain.com">privacy@yourdomain.com</a>.
      </p>
    </LegalPage>
  );
}
