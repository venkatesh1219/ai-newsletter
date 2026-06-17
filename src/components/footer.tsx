import Link from "next/link";
import { Sparkles } from "lucide-react";

import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <div className="container flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs space-y-3">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </span>
            {SITE.name}
          </Link>
          <p className="text-sm text-muted-foreground">{SITE.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
          <div className="space-y-3">
            <p className="font-semibold">Product</p>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#benefits" className="hover:text-foreground">
                  Benefits
                </a>
              </li>
              <li>
                <a href="#preview" className="hover:text-foreground">
                  Preview
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-foreground">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <p className="font-semibold">Legal</p>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="/privacy" className="hover:text-foreground">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-foreground">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <p className="font-semibold">Get started</p>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#subscribe" className="hover:text-foreground">
                  Subscribe free
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
