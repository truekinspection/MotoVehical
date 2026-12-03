import { z } from "zod";
import { zVinField } from "@/lib/vin-validation";
import {
  isSafeEmail,
  isSafeName,
  isSafePhone,
  sanitizeEmail,
  sanitizeMessage,
  sanitizeName,
  sanitizePhone,
} from "@/lib/input-sanitize";

function splitFullName(fullName: string): { firstName: string; lastName: string } {
  const t = fullName.trim().replace(/\s+/g, " ");
  if (!t) return { firstName: "", lastName: "" };
  const parts = t.split(" ");
  if (parts.length === 1) return { firstName: parts[0]!, lastName: "" };
  return {
    firstName: parts[0]!,
    lastName: parts.slice(1).join(" "),
  };
}

const zFullName = z
  .string()
  .trim()
  .superRefine((val, ctx) => {
    if (!isSafeName(val)) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a valid name (letters only, 2–80 characters).",
      });
    }
  })
  .transform((val) => sanitizeName(val).trim());

const zEmail = z
  .string()
  .trim()
  .superRefine((val, ctx) => {
    if (!isSafeEmail(val)) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a valid email address.",
      });
    }
  })
  .transform((val) => sanitizeEmail(val));

const zPhone = z
  .string()
  .trim()
  .superRefine((val, ctx) => {
    if (!isSafePhone(val)) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a valid US phone number.",
      });
    }
  })
  .transform((val) => sanitizePhone(val));

const zMessage = z
  .string()
  .trim()
  .min(10, "Message must be at least 10 characters.")
  .max(2000, "Message is too long.")
  .superRefine((val, ctx) => {
    if (/[<>`\\]/.test(val) || /javascript:/i.test(val)) {
      ctx.addIssue({
        code: "custom",
        message: "Message contains invalid characters.",
      });
    }
  })
  .transform((val) => sanitizeMessage(val));

/** Get Report intake (full name + email + phone + VIN). */
export const getReportFormSchema = z.object({
  name: zFullName,
  email: zEmail,
  phone: zPhone,
  vin: zVinField,
});

export type GetReportFormInput = z.infer<typeof getReportFormSchema>;

export function parseGetReportForm(raw: unknown) {
  const parsed = getReportFormSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false as const, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const { firstName, lastName } = splitFullName(parsed.data.name);
  return {
    success: true as const,
    data: {
      firstName,
      lastName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      vinNumber: parsed.data.vin.trim().toUpperCase(),
      displayName: parsed.data.name,
    },
  };
}

/** Contact form (full name + email + phone + message). */
export const contactFormSchema = z.object({
  name: zFullName,
  email: zEmail,
  phone: zPhone,
  message: zMessage,
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export function parseContactForm(raw: unknown) {
  const parsed = contactFormSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false as const, error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const { firstName, lastName } = splitFullName(parsed.data.name);
  return {
    success: true as const,
    data: {
      firstName,
      lastName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      message: parsed.data.message,
      displayName: parsed.data.name,
    },
  };
}

/** PaymentIntent creation body. */
export const paymentIntentBodySchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().max(80),
  email: zEmail,
  vin: zVinField,
  phone: z.string().trim().optional(),
});
