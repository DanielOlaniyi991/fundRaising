/**
 * Donation form validation rules and messages.
 * Share these with the backend team so their checks match the form's.
 */

export const MIN_DONATION = 5000; // naira
export const MAX_DONATION = 10_000_000; // naira

export const NAME_PATTERN = /^[\p{L}][\p{L}\s.'-]*$/u;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const formatNaira = (value: number) =>
  `₦${value.toLocaleString("en-NG")}`;

export function validateFullName(value: string): string {
  const name = value.trim();
  if (!name) return "Please enter your full name.";
  if (name.length < 2) return "Your name must be at least 2 characters.";
  if (name.length > 100) return "Your name must be 100 characters or fewer.";
  if (!NAME_PATTERN.test(name))
    return "Your name can only contain letters, spaces, hyphens and apostrophes.";
  return "";
}

export function validateEmail(value: string): string {
  const email = value.trim();
  if (!email) return "Please enter your email address.";
  if (email.length > 254 || !EMAIL_PATTERN.test(email))
    return "Enter a valid email address, e.g. john@example.com.";
  return "";
}

/** Validates an amount in naira, from a number or the raw text of an input. */
export function validateAmount(value: number | string): string {
  const raw = typeof value === "string" ? value.trim() : value;
  if (raw === "") return "Please enter the amount you'd like to donate.";
  const amount = Number(raw);
  if (!Number.isFinite(amount) || !Number.isInteger(amount))
    return "Enter a valid amount in whole naira.";
  if (amount < MIN_DONATION)
    return `The minimum donation is ${formatNaira(MIN_DONATION)}.`;
  if (amount > MAX_DONATION)
    return `For donations above ${formatNaira(MAX_DONATION)}, please contact us directly.`;
  return "";
}
