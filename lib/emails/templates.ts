import { BRAND_NAME, BRAND_SUPPORT_EMAIL, REPORT_PRICE_DISPLAY } from "@/lib/constants";
import { REPORT_PREVIEW_ACCESS_LABEL } from "@/lib/report-preview-access";
import { escapeHtml } from "./escape-html";

const BRAND = "#ffb300";
const BRAND_HOVER = "#ffc700";
const ACCENT = "#0084ff";
const FOOTER_BG = "#181818";
const MUTED = "#666666";
const BORDER = "#e6e6e6";

function emailShell(params: {
  title: string;
  preheader?: string;
  bodyHtml: string;
}): string {
  const pre = params.preheader
    ? `<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(params.preheader)}</div>`
    : "";
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/></head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
${pre}
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f5f5;padding:24px 12px;">
  <tr>
    <td align="center">
      <table role="presentation" width="100%" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid ${BORDER};box-shadow:0 4px 24px rgba(0,0,0,0.06);">
        <tr>
          <td style="background:${BRAND};padding:20px 24px;text-align:center;">
            <div style="font-size:22px;font-weight:800;color:#000000;letter-spacing:-0.02em;">${escapeHtml(BRAND_NAME)}</div>
            <div style="font-size:13px;color:rgba(0,0,0,0.75);margin-top:4px;">${escapeHtml(params.title)}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 24px 32px;color:#181818;font-size:15px;line-height:1.6;">
            ${params.bodyHtml}
          </td>
        </tr>
        <tr>
          <td style="background:${FOOTER_BG};padding:16px 24px;text-align:center;font-size:12px;color:#999999;line-height:1.5;">
            © ${new Date().getFullYear()} ${escapeHtml(BRAND_NAME)} · USA VIN history reports<br/>
            <a href="https://motovehicle.com" style="color:${ACCENT};text-decoration:none;">motovehicle.com</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function ctaButton(href: string, label: string): string {
  return `<table role="presentation" cellspacing="0" cellpadding="0" style="margin:20px 0;">
<tr><td style="border-radius:999px;background:${BRAND};">
<a href="${href}" style="display:inline-block;padding:14px 28px;font-weight:700;color:#000000;text-decoration:none;font-size:15px;border-radius:999px;">${escapeHtml(label)}</a>
</td></tr></table>`;
}

function summaryTable(rows: { label: string; value: string }[]): string {
  const rowsHtml = rows
    .map(
      (r) => `<tr>
<td style="padding:10px 12px;border-bottom:1px solid ${BORDER};font-weight:600;color:${MUTED};width:38%;">${escapeHtml(r.label)}</td>
<td style="padding:10px 12px;border-bottom:1px solid ${BORDER};color:#181818;">${escapeHtml(r.value)}</td>
</tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin:16px 0;border:1px solid ${BORDER};border-radius:8px;overflow:hidden;">
${rowsHtml}</table>`;
}

export function buildContactConfirmationEmailHtml(params: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  forOwner?: boolean;
}): string {
  const forOwner = params.forOwner === true;
  const fn = escapeHtml(params.firstName.trim());
  const summary = summaryTable([
    {
      label: "Name",
      value: `${params.firstName.trim()} ${params.lastName.trim()}`.trim(),
    },
    { label: "Email", value: params.email.trim() },
    { label: "Phone", value: params.phone.trim() || "—" },
  ]);
  const messageBlock = `
<p style="margin:16px 0 8px;font-weight:700;color:#181818;">Message</p>
<div style="background:#eff7ff;border:1px solid #d0e8ff;border-left:4px solid ${ACCENT};border-radius:8px;padding:14px 16px;font-size:14px;color:#181818;white-space:pre-wrap;">${escapeHtml(params.message)}</div>`;

  const body = forOwner
    ? `
<p style="margin:0 0 16px;">Hi,</p>
<p style="margin:0 0 16px;">Someone submitted the <strong>contact form</strong> on ${escapeHtml(BRAND_NAME)}. Details below — please follow up when you can.</p>
${summary}
${messageBlock}
`
    : `
<p style="margin:0 0 16px;">Hi ${fn},</p>
<p style="margin:0 0 16px;">Thanks for contacting <strong>${escapeHtml(BRAND_NAME)}</strong>. We’ve received your message and will get back to you within <strong>6–12 working hours</strong>.</p>
${summary}
${messageBlock}
<p style="margin:20px 0 0;font-size:14px;color:${MUTED};">No need to reply to confirm — we already have your note on file.</p>
`;
  return emailShell({
    title: forOwner ? "New contact (team copy)" : "Message received",
    preheader: forOwner
      ? "New contact form submission"
      : "We’ve received your message",
    bodyHtml: body,
  });
}

export function buildNewReportRequestOwnerEmailHtml(params: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  vin: string;
}): string {
  const fullName =
    `${params.firstName.trim()} ${params.lastName.trim()}`.trim() || "Customer";
  const body = `
<p style="margin:0 0 16px;">Hi,</p>
<p style="margin:0 0 16px;">A new <strong>Get Report</strong> request was submitted on ${escapeHtml(BRAND_NAME)}. A VIN check / checkout should follow.</p>
${summaryTable([
  { label: "Name", value: fullName },
  { label: "Email", value: params.email },
  { label: "Phone", value: params.phone || "—" },
  { label: "VIN", value: params.vin },
])}
`;
  return emailShell({
    title: "New report request",
    preheader: `New request for VIN ${params.vin}`,
    bodyHtml: body,
  });
}

export function buildReportDeliveryEmailHtml(params: {
  customerName: string;
  reportUrl: string;
  vin: string;
  reportId?: string | null;
  transactionId?: string | null;
  customerEmail?: string;
  customerPhone?: string;
  vehicleYear?: string;
  vehicleMake?: string;
  vehicleModel?: string;
  forOwner?: boolean;
}): string {
  const forOwner = params.forOwner === true;
  const name = escapeHtml(params.customerName.trim() || "there");
  const reportIdDisplay =
    typeof params.reportId === "string" && params.reportId.trim()
      ? params.reportId.trim()
      : "—";
  const transactionDisplay =
    typeof params.transactionId === "string" && params.transactionId.trim()
      ? params.transactionId.trim()
      : "—";
  const emailDisplay = params.customerEmail?.trim() || "—";
  const phoneDisplay = params.customerPhone?.trim() || "—";
  const vehicleBits = [
    params.vehicleYear,
    params.vehicleMake,
    params.vehicleModel,
  ]
    .filter(Boolean)
    .join(" ");
  const tableRows: { label: string; value: string }[] = [
    { label: "Name", value: params.customerName.trim() || "—" },
    { label: "Email", value: emailDisplay },
    { label: "Phone", value: phoneDisplay },
    { label: "VIN", value: params.vin },
    ...(vehicleBits
      ? [{ label: "Year / Make / Model", value: vehicleBits }]
      : []),
    { label: "Price", value: REPORT_PRICE_DISPLAY },
    { label: "Stripe Payment Intent ID", value: transactionDisplay },
    { label: "ClearVIN Report ID", value: reportIdDisplay },
    { label: "Link valid for", value: REPORT_PREVIEW_ACCESS_LABEL },
  ];
  const body = forOwner
    ? `
<p style="margin:0 0 16px;">Hi,</p>
<p style="margin:0 0 16px;">A customer completed payment and their <strong>vehicle history report</strong> is ready.</p>
${summaryTable(tableRows)}
${ctaButton(params.reportUrl, "View Vehicle Report")}
`
    : `
<p style="margin:0 0 16px;">Hi ${name},</p>
<p style="margin:0 0 16px;">Thank you for your purchase — your <strong>vehicle history report</strong> is ready. Use the secure button below to view, print, or download it.</p>
${summaryTable(tableRows)}
${ctaButton(params.reportUrl, "View Vehicle Report")}
<p style="margin:16px 0 0;font-size:13px;color:${MUTED};word-break:break-all;">If the button doesn’t work, copy this URL:<br/><a href="${params.reportUrl}" style="color:${ACCENT};">${escapeHtml(params.reportUrl)}</a></p>
<p style="margin:20px 0 0;font-size:13px;color:${MUTED};">Questions? Contact <a href="mailto:${escapeHtml(BRAND_SUPPORT_EMAIL)}" style="color:${ACCENT};">${escapeHtml(BRAND_SUPPORT_EMAIL)}</a>.</p>
`;
  return emailShell({
    title: forOwner ? "Purchase complete (team copy)" : "Your report is ready",
    preheader: forOwner
      ? `Report ready for VIN ${params.vin}`
      : `Open your report for VIN ${params.vin}`,
    bodyHtml: body,
  });
}
