/** Trust-boundary sanitizers for the Get Report form (frontend demo). */

const NAME_MAX = 80;
const EMAIL_MAX = 120;
const PHONE_MAX = 20;
const MESSAGE_MAX = 2000;

export function sanitizeName(raw: string) {
  // Don't trim on every keystroke — trailing space is needed while typing a surname.
  return raw
    .replace(/[^\p{L}\p{M}\s'.-]/gu, "")
    .replace(/\s{2,}/g, " ")
    .slice(0, NAME_MAX);
}

export function sanitizeEmail(raw: string) {
  return raw
    .replace(/[^\w.@+-]/g, "")
    .trim()
    .toLowerCase()
    .slice(0, EMAIL_MAX);
}

export function sanitizePhone(raw: string) {
  return raw.replace(/[^\d+()\s.-]/g, "").trim().slice(0, PHONE_MAX);
}

export function sanitizeVin(raw: string) {
  return raw
    .toUpperCase()
    .replace(/[^A-HJ-NPR-Z0-9]/g, "")
    .slice(0, 17);
}

export function isSafeName(value: string) {
  const trimmed = value.trim();
  return (
    trimmed.length >= 2 &&
    trimmed.length <= NAME_MAX &&
    /^[\p{L}\p{M}][\p{L}\p{M}\s'.-]*$/u.test(trimmed) &&
    !/[<>`\\/;]/.test(trimmed)
  );
}

export function isSafeEmail(value: string) {
  return (
    value.length <= EMAIL_MAX &&
    /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value) &&
    !/[<>`"\\\s]/.test(value)
  );
}

export function isSafePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return (
    digits.length >= 10 &&
    digits.length <= 11 &&
    /^\+?1?[\s.-]?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/.test(value)
  );
}

export function isSafeVin(value: string) {
  return /^[A-HJ-NPR-Z0-9]{17}$/.test(value);
}

export function sanitizeMessage(raw: string) {
  return raw.replace(/[<>`\\]/g, "").trim().slice(0, MESSAGE_MAX);
}
