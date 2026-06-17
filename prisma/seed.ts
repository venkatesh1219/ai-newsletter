import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Seeds a handful of sample subscribers so the admin dashboard has data
 * to render in local development. Safe to run multiple times (upsert by email).
 */
async function main() {
  const samples = [
    { name: "Ava Thompson", email: "ava@example.com", verified: true },
    { name: "Liam Carter", email: "liam@example.com", verified: true },
    { name: "Sophia Nguyen", email: "sophia@example.com", verified: false },
    { name: "Noah Patel", email: "noah@example.com", verified: true },
    { name: "Mia Rodriguez", email: "mia@example.com", verified: false },
  ];

  for (const s of samples) {
    await prisma.subscriber.upsert({
      where: { email: s.email },
      update: {},
      create: {
        name: s.name,
        email: s.email,
        verified: s.verified,
        verifiedAt: s.verified ? new Date() : null,
        verificationToken: s.verified ? null : crypto.randomUUID(),
      },
    });
  }

  console.log(`Seeded ${samples.length} subscribers.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
