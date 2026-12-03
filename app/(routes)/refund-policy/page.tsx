import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Refund Policy | MotoVehical",
  description:
    "MotoVehical refund policy, including the 14-day refund window and how to request a refund.",
};

export default function RefundPolicy() {
  return (
    <LegalPage
      title="Refund Policy"
      intro={[
        "Thank you for choosing MotoVehical. Please read this Refund Policy carefully before making a purchase.",
      ]}
      sections={[
        {
          title: "14-Day Refund Window",
          paragraphs: [
            "You may request a full refund within 14 days of the date of your purchase. To request a refund, contact us at our contact page within that 14-day period with your order details.",
          ],
        },
        {
          title: "How to Request a Refund",
          paragraphs: [
            "To initiate a refund, please contact MotoVehical within 14 days of your purchase date. Include your order number and the email address used at checkout. We will process your refund request promptly.",
          ],
        },
        {
          title: "Refund Processing",
          paragraphs: [
            "Once your refund request is received and approved, the refund will be issued to your original payment method. Please allow a few business days for the refund to appear in your account, depending on your payment provider.",
          ],
        },
        {
          title: "Contact Us",
          paragraphs: [
            "For any questions or concerns regarding this policy, please contact us.",
          ],
        },
      ]}
    />
  );
}
