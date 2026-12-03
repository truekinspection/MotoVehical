"use server";

import prisma from "@/lib/prisma";
import { BRAND_NAME } from "@/lib/constants";
import { createResendClient } from "@/lib/emails/resend-config";
import { sendOwnerCopy } from "@/lib/emails/send-owner-copy";
import { buildNewReportRequestOwnerEmailHtml } from "@/lib/emails/templates";
import { parseGetReportForm } from "@/lib/validation/schemas";

/**
 * Get Report intake: validate → save DB → owner-only new-request email.
 * Customer confirmation is deferred until payment + report delivery.
 */
export async function handleReportRequest(raw: unknown) {
  const parsed = parseGetReportForm(raw);
  if (!parsed.success) {
    return { success: false as const, error: parsed.error };
  }

  const { firstName, lastName, email, phone, vinNumber } = parsed.data;

  try {
    const report = await prisma.report.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        vinNumber,
      },
    });

    const resend = createResendClient();
    if (resend) {
      await sendOwnerCopy(resend, {
        customerEmail: email,
        subject: `[${BRAND_NAME}] New report request — ${vinNumber}`,
        html: buildNewReportRequestOwnerEmailHtml({
          firstName,
          lastName,
          email,
          phone,
          vin: vinNumber,
        }),
        logContext: "handleReportRequest",
      });
    }

    return {
      success: true as const,
      data: {
        id: report.id,
        firstName,
        lastName,
        email,
        phone,
        vinNumber,
      },
    };
  } catch (error) {
    console.error("[handleReportRequest]", error);
    return {
      success: false as const,
      error: "We could not save your request. Please try again.",
    };
  }
}
