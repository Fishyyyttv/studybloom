import type { User } from "@clerk/backend";

const allowedEmailDomains = new Set(["gmail.com", "googlemail.com"]);

export function isVerifiedGmailUser(user: User | null | undefined) {
  const email = user?.primaryEmailAddress;

  if (!email) {
    return false;
  }

  const domain = email.emailAddress.toLowerCase().split("@")[1] ?? "";

  return (
    allowedEmailDomains.has(domain) &&
    email.verification?.status === "verified"
  );
}

export function getPrimaryEmail(user: User | null | undefined) {
  return user?.primaryEmailAddress?.emailAddress ?? null;
}

export function getAccessLabel(email: string | null) {
  if (!email) {
    return "Verification pending";
  }

  const domain = email.toLowerCase().split("@")[1] ?? "";

  if (allowedEmailDomains.has(domain)) {
    return "Verified Gmail";
  }

  const label = domain.split(".")[0] ?? domain;

  if (!label) {
    return "Verified account";
  }

  return label
    .split(/[-_]/g)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}
