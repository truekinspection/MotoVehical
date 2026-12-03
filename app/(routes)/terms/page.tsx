import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions | MotoVehical",
  description:
    "Terms & Conditions governing use of the MotoVehical website and vehicle history report services.",
};

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro={[
        "These Terms & Conditions govern your use of the MotoVehical website and services. By accessing or using our services, you agree to be bound by these terms. Please read them carefully.",
      ]}
      meta={["Legal Business Name: MotoVehical"]}
      sections={[
        {
          title: "Use of Services",
          paragraphs: [
            "MotoVehical provides vehicle history reports and related digital products. You agree to use our services only for lawful purposes and in accordance with these Terms & Conditions.",
          ],
        },
        {
          title: "Purchases and Payments",
          paragraphs: [
            "All purchases are processed securely. By completing a purchase, you agree to our Refund Policy, which provides a 14-day refund window on all orders.",
          ],
        },
        {
          title: "Intellectual Property",
          paragraphs: [
            "All content, trademarks, and data on this website are the property of MotoVehical or its licensors. You may not reproduce, distribute, or create derivative works without our express written permission.",
          ],
        },
        {
          title: "Disclaimer of Warranties",
          paragraphs: [
            'MotoVehical provides its services "as is" without any warranties, express or implied. We do not guarantee the accuracy, completeness, or timeliness of vehicle history information.',
          ],
        },
        {
          title: "Limitation of Liability",
          paragraphs: [
            "MotoVehical shall not be liable for any indirect, incidental, special, or consequential damages arising out of your use of our services.",
          ],
        },
        {
          title: "Privacy",
          paragraphs: [
            "Your use of our services is also governed by our Privacy Policy, which is incorporated into these Terms by reference.",
          ],
        },
        {
          title: "Changes to Terms",
          paragraphs: [
            "MotoVehical reserves the right to modify these Terms at any time. Your continued use of the services after any changes constitutes your acceptance of the new Terms.",
          ],
        },
        {
          title: "Contact Us",
          paragraphs: [
            "For any questions about these Terms & Conditions, please contact us.",
          ],
        },
        {
          title: "NMVTIS Notice",
          paragraphs: [
            "MotoVehical is not directly partnered with NMVTIS. NMVTIS-related records shown in reports are provided through licensed third-party data sources, including ClearVin.",
          ],
        },
      ]}
    />
  );
}
