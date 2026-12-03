import "server-only";

/** Default ops inbox when OWNER_EMAIL is not set in env. */
export const DEFAULT_OWNER_EMAIL = "contact.motovehicle@gmail.com";

export function getOwnerEmail(): string {
  const raw = process.env.OWNER_EMAIL?.trim();
  return raw && raw.length > 0 ? raw : DEFAULT_OWNER_EMAIL;
}

export function shouldSendOwnerCopy(customerEmail: string): boolean {
  const owner = getOwnerEmail();
  if (!owner) return false;
  return owner.toLowerCase() !== customerEmail.trim().toLowerCase();
}
