import Link from "next/link";
import { cn } from "@/lib/utils";

const SAMPLE_PDF_HREF = "/sample/sample-report.pdf";

type PdfReportViewerProps = {
  title?: string;
  description?: string;
  className?: string;
};

export function PdfReportViewer({
  title = "Sample Report",
  description = "This is a sample copy of a vehicle report in PDF format.",
  className,
}: PdfReportViewerProps) {
  return (
    <div className={cn("bg-background", className)}>
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-4 md:px-8 md:pt-12">
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-[15px] text-muted-foreground md:text-base">
          {description}
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-4 md:px-8">
        <div className="overflow-hidden rounded-2xl border border-border bg-muted/30 shadow-(--brand-shadow-sm)">
          <iframe
            title="MotoVehical sample vehicle history report PDF"
            src={`${SAMPLE_PDF_HREF}#view=FitH`}
            className="h-[min(85vh,920px)] w-full bg-white"
          />
        </div>
      </div>

      <p className="mx-auto max-w-6xl px-5 pb-12 text-sm text-muted-foreground md:px-8">
        If the PDF does not load in your browser,{" "}
        <Link
          href={SAMPLE_PDF_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          open the sample report directly
        </Link>
        .
      </p>
    </div>
  );
}
