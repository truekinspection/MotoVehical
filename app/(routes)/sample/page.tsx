import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PdfReportViewer } from "@/components/pdf-report-viewer";

export const metadata: Metadata = {
  title: "Sample Report | MotoVehical",
  description:
    "Preview a sample MotoVehical USA VIN history report PDF before you buy.",
};

export default function Sample() {
  return (
    <>
      <Navbar />
      <main>
        <PdfReportViewer />
      </main>
      <Footer />
    </>
  );
}
