import type { Metadata } from "next";
import {
  Users,
  CheckCircle2,
  Percent,
  Share2,
  Sparkles,
} from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAdminStats } from "@/lib/admin-stats";
import { formatDate } from "@/lib/utils";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const stats = await getAdminStats();

  const cards = [
    { label: "Total subscribers", value: stats.total.toLocaleString(), icon: Users },
    { label: "Verified", value: stats.verified.toLocaleString(), icon: CheckCircle2 },
    { label: "Conversion rate", value: `${stats.conversionRate}%`, icon: Percent },
    { label: "Referred signups", value: stats.totalReferred.toLocaleString(), icon: Share2 },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </span>
            {SITE.name} · Admin
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container space-y-8 py-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Subscriber growth and referral performance at a glance.
          </p>
        </div>

        {/* Stat cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <Card key={c.label}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {c.label}
                </CardTitle>
                <c.icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{c.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Recent signups */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent signups</CardTitle>
            </CardHeader>
            <CardContent>
              {stats.recent.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No subscribers yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left text-muted-foreground">
                        <th className="pb-3 pr-4 font-medium">Name</th>
                        <th className="pb-3 pr-4 font-medium">Email</th>
                        <th className="pb-3 pr-4 font-medium">Status</th>
                        <th className="pb-3 font-medium">Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recent.map((s) => (
                        <tr key={s.id} className="border-b last:border-0">
                          <td className="py-3 pr-4 font-medium">{s.name}</td>
                          <td className="py-3 pr-4 text-muted-foreground">{s.email}</td>
                          <td className="py-3 pr-4">
                            <span
                              className={
                                s.verified
                                  ? "inline-flex items-center rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-medium text-primary"
                                  : "inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                              }
                            >
                              {s.verified ? "Verified" : "Pending"}
                            </span>
                          </td>
                          <td className="py-3 text-muted-foreground">
                            {formatDate(s.createdAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Top referrers */}
          <Card>
            <CardHeader>
              <CardTitle>Top referrers</CardTitle>
            </CardHeader>
            <CardContent>
              {stats.referrers.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No referrals yet.
                </p>
              ) : (
                <ul className="space-y-3">
                  {stats.referrers.map((r, i) => (
                    <li key={r.code} className="flex items-center justify-between">
                      <span className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
                          {i + 1}
                        </span>
                        <code className="text-sm">{r.code}</code>
                      </span>
                      <span className="text-sm font-semibold">
                        {r.count} {r.count === 1 ? "referral" : "referrals"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
