"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND_SUPPORT_EMAIL } from "@/lib/constants";

type PageState = "loading" | "success" | "error";

const FLOW_ERROR_MESSAGES: Record<string, string> = {
  fetch_failed:
    "We could not retrieve your report from ClearVIN right after payment. Please contact support.",
  store_failed:
    "Your payment went through, but we could not save your report session. Please contact support with your order confirmation.",
  unexpected:
    "Something went wrong while preparing your report. Please contact support if this continues.",
};

function ReportPreviewContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const vin = searchParams.get("vin");
  const flowError = searchParams.get("error");

  const [state, setState] = useState<PageState>("loading");
  const [reportHtml, setReportHtml] = useState("");
  const [resolvedVin, setResolvedVin] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!token) {
      if (flowError) {
        setErrorMsg(
          FLOW_ERROR_MESSAGES[flowError] || FLOW_ERROR_MESSAGES.unexpected,
        );
        setState("error");
        return;
      }
      setErrorMsg(
        "No report token was provided. Open the link from your email, or return home to start again.",
      );
      setState("error");
      return;
    }

    async function loadReport() {
      try {
        const res = await fetch(
          `/api/store-report?token=${encodeURIComponent(token!)}`,
        );

        if (res.status === 410) {
          throw new Error(
            "This report link has expired. Secure links stay active for 30 days.",
          );
        }

        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as {
            error?: string;
          };
          throw new Error(data.error || `Server error: ${res.status}`);
        }

        const data = (await res.json()) as { html?: string; vin?: string };
        setReportHtml(data.html || "");
        setResolvedVin(data.vin || vin || "N/A");
        setState("success");
      } catch (err: unknown) {
        const msg =
          err instanceof Error ? err.message : "Failed to load report.";
        setErrorMsg(msg);
        setState("error");
      }
    }

    void loadReport();
  }, [token, vin, flowError]);

  useEffect(() => {
    if (state !== "success" || !iframeRef.current || !reportHtml) return;

    const iframe = iframeRef.current;
    const doc = iframe.contentDocument;
    if (!doc) return;

    doc.open();
    doc.write(reportHtml);
    doc.close();

    const minHeightPx = () =>
      Math.max(
        Math.round(
          typeof window !== "undefined" ? window.innerHeight * 0.65 : 600,
        ),
        480,
      );

    let raf = 0;
    const applyHeight = () => {
      const root = doc.documentElement;
      const body = doc.body;
      const contentH = Math.max(
        root?.scrollHeight ?? 0,
        body?.scrollHeight ?? 0,
        root?.offsetHeight ?? 0,
        body?.offsetHeight ?? 0,
        minHeightPx(),
      );
      iframe.style.height = `${contentH}px`;
    };

    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(applyHeight);
    };

    schedule();
    window.addEventListener("resize", schedule);
    const ro =
      typeof ResizeObserver !== "undefined" && doc.body
        ? new ResizeObserver(schedule)
        : null;
    ro?.observe(doc.body);
    doc.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", schedule, { once: true });
    });
    const t0 = window.setTimeout(schedule, 0);
    const t1 = window.setTimeout(schedule, 1000);

    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, [state, reportHtml]);

  return (
    <main className="flex min-h-screen w-full max-w-[100vw] flex-col overflow-x-auto bg-muted/40">
      <div className="w-full shrink-0 border-b border-border bg-foreground text-background">
        <div className="w-full px-4 py-4 md:px-6 md:py-5">
          <div className="mb-1 flex items-center gap-2">
            <FileText className="size-5 shrink-0 text-primary" />
            <span className="text-xs font-semibold tracking-widest text-background/70 uppercase md:text-sm">
              Vehicle History Report
            </span>
          </div>
          <h1 className="text-xl font-bold break-words md:text-2xl">
            {state === "loading"
              ? "Fetching your report…"
              : state === "success"
                ? `Report for VIN: ${resolvedVin}`
                : "Report Unavailable"}
          </h1>
          {state === "success" ? (
            <p className="mt-1 text-xs text-background/70 md:text-sm">
              Provided by ClearVIN · Powered by MotoVehical
            </p>
          ) : null}
        </div>
        <div className="h-1 w-full bg-primary" />
      </div>

      <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col">
        {state === "loading" ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24">
            <Loader2 className="size-10 animate-spin text-accent" />
            <div className="text-center">
              <p className="text-xl font-semibold text-foreground">
                Preparing your report…
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                This may take a few seconds. Please don&apos;t close this page.
              </p>
            </div>
          </div>
        ) : null}

        {state === "error" ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-20">
            <AlertTriangle className="size-14 text-destructive" />
            <div className="max-w-lg text-center">
              <h2 className="mb-3 text-2xl font-bold text-foreground">
                Unable to Load Report
              </h2>
              <p className="mb-2 text-muted-foreground">{errorMsg}</p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  nativeButton={false}
                  render={<a href={`mailto:${BRAND_SUPPORT_EMAIL}`} />}
                  className="rounded-full font-bold"
                >
                  Contact Support
                </Button>
                <Button
                  nativeButton={false}
                  render={<Link href="/#home" />}
                  variant="outline"
                  className="rounded-full"
                >
                  Return Home
                </Button>
              </div>
            </div>
          </div>
        ) : null}

        {state === "success" ? (
          <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col">
            <div className="w-full border-b border-success/20 bg-success/10 px-4 py-3 md:px-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />
                <p className="text-sm leading-relaxed font-medium text-foreground">
                  Your vehicle history report is ready. This page stays available
                  for 30 days from purchase. Use the report&apos;s toolbar to
                  download or print a copy.
                </p>
              </div>
            </div>
            <div className="min-h-0 w-full flex-1 overflow-auto bg-white">
              <iframe
                ref={iframeRef}
                title="Vehicle History Report"
                className="block w-full border-0 bg-white"
                style={{ width: "100%", minHeight: "min(70dvh, 640px)" }}
                sandbox="allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads allow-modals"
              />
            </div>
          </div>
        ) : null}
      </div>
    </main>
  );
}

export default function ReportPreviewPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen w-full flex-col items-center justify-center bg-muted/40">
          <Loader2 className="size-8 animate-spin text-accent" />
        </div>
      }
    >
      <ReportPreviewContent />
    </Suspense>
  );
}
