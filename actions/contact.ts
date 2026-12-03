"use server";

import prisma from "@/lib/prisma";
import { createResendClient, getResendFrom } from "@/lib/emails/resend-config";
import { sendOwnerCopy } from "@/lib/emails/send-owner-copy";
import { buildContactConfirmationEmailHtml } from "@/lib/emails/templates";
import { parseContactForm } from "@/lib/validation/schemas";
import { BRAND_NAME } from "@/lib/constants";

export async function handleContactForm(raw: unknown) {
  const parsed = parseContactForm(raw);
  if (!parsed.success) {
    return { success: false as const, error: parsed.error };
  }

  const { firstName, lastName, email, phone, message } = parsed.data;

  try {
    const contact = await prisma.contact.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        vnnumber: phone,
        message,
      },
    });

    const resend = createResendClient();
    if (resend) {
      const from = getResendFrom();
      const htmlCustomer = buildContactConfirmationEmailHtml({
        firstName,
        lastName,
        email,
        phone,
        message,
      });
      const htmlOwner = buildContactConfirmationEmailHtml({
        firstName,
        lastName,
        email,
        phone,
        message,
        forOwner: true,
      });

      try {
        await resend.emails.send({
          from,
          to: email,
          subject: `We've received your message — ${BRAND_NAME}`,
          html: htmlCustomer,
        });
      } catch (emailErr) {
        console.error("[handleContactForm] customer email failed", emailErr);
      }

      await sendOwnerCopy(resend, {
        customerEmail: email,
        subject: `[${BRAND_NAME}] New contact — ${email}`,
        html: htmlOwner,
        logContext: "handleContactForm",
      });
    }

    return { success: true as const, data: { id: contact.id } };
  } catch (error) {
    console.error("[handleContactForm]", error);
    return {
      success: false as const,
      error: "We could not send your message. Please try again.",
    };
  }
}
