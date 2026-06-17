import "server-only";

import { prisma } from "@/lib/prisma";

export type AdminStats = Awaited<ReturnType<typeof getAdminStats>>;

/** Aggregates all metrics shown on the admin dashboard in a few queries. */
export async function getAdminStats() {
  const [total, verified, recent, referrers] = await Promise.all([
    prisma.subscriber.count(),
    prisma.subscriber.count({ where: { verified: true } }),
    prisma.subscriber.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      select: {
        id: true,
        name: true,
        email: true,
        verified: true,
        referredBy: true,
        createdAt: true,
      },
    }),
    // Top referrers: group unverified+verified by who referred them.
    prisma.subscriber.groupBy({
      by: ["referredBy"],
      where: { referredBy: { not: null } },
      _count: { referredBy: true },
      orderBy: { _count: { referredBy: "desc" } },
      take: 5,
    }),
  ]);

  const totalReferred = referrers.reduce(
    (sum, r) => sum + r._count.referredBy,
    0
  );

  const conversionRate = total > 0 ? Math.round((verified / total) * 100) : 0;

  return {
    total,
    verified,
    unverified: total - verified,
    conversionRate,
    totalReferred,
    recent,
    referrers: referrers.map((r) => ({
      code: r.referredBy as string,
      count: r._count.referredBy,
    })),
  };
}
