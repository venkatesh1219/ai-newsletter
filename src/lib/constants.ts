export const SITE = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? "AI Toolkit Weekly",
  tagline: "AI Tools • Automation • Side Hustles • Digital Marketing",
  description:
    "Join 12,000+ builders getting the best AI tools, automation playbooks, side-hustle ideas, and digital-marketing tactics — every week, free.",
  leadMagnet: "100 Free AI Tools + 500 ChatGPT Prompts + 50 AI Side Hustle Ideas",
} as const;

export const STATS = {
  subscribers: "12,000+",
  rating: "4.9/5",
  openRate: "62%",
} as const;
