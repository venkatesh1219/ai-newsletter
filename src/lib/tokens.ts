import { randomBytes } from "crypto";

/**
 * Generates a cryptographically secure, URL-safe verification token.
 * 32 bytes -> 64 hex chars, effectively unguessable.
 */
export function generateVerificationToken(): string {
  return randomBytes(32).toString("hex");
}

/** Generates a short, human-friendly referral code (e.g. "AI7K3Q9P"). */
export function generateReferralCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(8);
  let code = "";
  for (let i = 0; i < 8; i++) {
    code += alphabet[bytes[i] % alphabet.length];
  }
  return code;
}
