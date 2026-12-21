const adminEmails = (process.env.ADMIN_EMAILS || "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export const CUSTOMIZATION_STATUSES = ["pending", "received", "reviewed", "solved"];

export function isAdminEmail(email) {
  if (!email) return false;
  return adminEmails.includes(String(email).trim().toLowerCase());
}

export function normalizeCustomizationStatus(value) {
  const status = String(value || "").trim().toLowerCase();
  return CUSTOMIZATION_STATUSES.includes(status) ? status : null;
}
