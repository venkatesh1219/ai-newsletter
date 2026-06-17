import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that govern your use of ${SITE.name}.`,
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="June 17, 2026">
      <p>
        By subscribing to and using {SITE.name} (&ldquo;the Service&rdquo;), you agree to these
        Terms of Service. Please read them carefully.
      </p>

      <h2>The Service</h2>
      <p>
        {SITE.name} is a free email newsletter covering AI tools, automation, side hustles, and
        digital marketing, along with downloadable resources. Content is provided for
        informational and educational purposes only.
      </p>

      <h2>Subscriptions</h2>
      <ul>
        <li>Subscriptions are free and require email confirmation (double opt-in).</li>
        <li>You may unsubscribe at any time using the link in any email.</li>
        <li>You agree to provide accurate information when subscribing.</li>
      </ul>

      <h2>Acceptable use</h2>
      <p>
        You agree not to misuse the Service, including by attempting to subscribe others
        without their consent, scraping content, or interfering with our systems.
      </p>

      <h2>Intellectual property</h2>
      <p>
        All content, including the newsletter and downloadable toolkit, is owned by{" "}
        {SITE.name} unless otherwise stated. You may use the resources for personal and
        commercial projects but may not resell or redistribute them as your own.
      </p>

      <h2>Disclaimer</h2>
      <p>
        Side-hustle and marketing ideas are shared in good faith but carry no guarantee of
        income or results. You are responsible for your own business decisions.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        The Service is provided &ldquo;as is&rdquo; without warranties of any kind. We are not
        liable for any damages arising from your use of the Service or its content.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these Terms from time to time. Continued use of the Service after changes
        constitutes acceptance of the revised Terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions? Email us at <a href="mailto:support@yourdomain.com">support@yourdomain.com</a>.
      </p>
    </LegalPage>
  );
}
