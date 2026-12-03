import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PdfReportViewer } from "@/components/pdf-report-viewer";

export const metadata: Metadata = {
  title: "Report Preview | MotoVehical",
  description:
    "Preview your MotoVehical vehicle history report as a scrollable PDF.",
};

export default function ReportPreviewPage() {
  return (
    <>
      <Navbar />
      <main>
        <PdfReportViewer
          title="Report Preview"
          description="Scroll through the full vehicle history report PDF below."
        />
      </main>
      <Footer />
    </>
  );
}
