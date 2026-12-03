import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | MotoVehical",
  description:
    "How MotoVehical collects, uses, and protects your information when you use our website and services.",
};

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={[
        'MotoVehical ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.',
      ]}
      sections={[
        {
          title: "Information We Collect",
          paragraphs: [
            "We may collect personal information that you voluntarily provide to us, such as your name, email address, and payment details when you make a purchase or contact us. We also collect non-personal information such as browser type and pages visited through cookies and analytics tools.",
          ],
        },
        {
          title: "How We Use Your Information",
          paragraphs: [
            "We use the information we collect to process your orders, deliver vehicle history reports, respond to inquiries, improve our website, and comply with legal obligations. We do not sell your personal information to third parties.",
          ],
        },
        {
          title: "Data Security",
          paragraphs: [
            "We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction.",
          ],
        },
        {
          title: "Third-Party Services",
          paragraphs: [
            "We may use third-party service providers (such as payment processors) to help operate our website and deliver services. These providers have access to your information only to perform specific tasks on our behalf and are obligated to keep your information confidential.",
          ],
        },
        {
          title: "Your Rights",
          paragraphs: [
            "You have the right to access, correct, or request deletion of your personal information. To exercise these rights, please contact us through our contact page.",
          ],
        },
        {
          title: "Changes to This Policy",
          paragraphs: [
            "MotoVehical reserves the right to update this Privacy Policy at any time. We will notify you of significant changes by posting the new policy on this page.",
          ],
        },
        {
          title: "Contact Us",
          paragraphs: [
            "If you have any questions about this Privacy Policy, please contact us.",
          ],
        },
      ]}
    />
  );
}
