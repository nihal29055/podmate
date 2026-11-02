export const PERSONAL_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "yahoo.com",
  "yahoo.co.in",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "icloud.com",
  "mail.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "zoho.com",
  "yandex.com",
]);

export function isCorporateEmail(email: string): boolean {
  if (!email || !email.includes("@")) return false;
  const domain = email.split("@")[1].toLowerCase().trim();
  return !PERSONAL_EMAIL_DOMAINS.has(domain);
}

export function extractCompanyFromEmail(email: string): string {
  if (!email || !email.includes("@")) return "Verified Corporate";
  const domain = email.split("@")[1].toLowerCase().trim();
  const namePart = domain.split(".")[0];
  return namePart.charAt(0).toUpperCase() + namePart.slice(1);
}

