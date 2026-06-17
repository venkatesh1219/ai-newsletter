import { z } from "zod";

export const subscribeSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "That name is a little too long."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(254, "That email is too long."),
  // Optional referral code captured from the ?ref= query param.
  referredBy: z
    .string()
    .trim()
    .max(32)
    .optional()
    .transform((v) => (v ? v.toUpperCase() : undefined)),
  // Honeypot field — must stay empty. Bots tend to fill every field.
  company: z.string().max(0, "Bot detected.").optional(),
});

export type SubscribeInput = z.infer<typeof subscribeSchema>;
