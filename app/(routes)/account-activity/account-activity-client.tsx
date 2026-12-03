"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  FileSearch,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  fetchClearVinProductionStats,
  type AccountActivityStatsRow,
  type StatsGranularity,
} from "./actions";

type StatsRow = AccountActivityStatsRow;

function formatDateISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function startOfWeek(d: Date): Date {
  const copy = new Date(d);
  const day = copy.getDay();
  const diff = day === 0 ? 6 : day - 1;
  copy.setDate(copy.getDate() - diff);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function startOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

function startOfNextMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth() + 1, 1);
}

function addDays(d: Date, n: number): Date {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + n);
  return copy;
}

function sumCounts(rows: StatsRow[]): number {
  return rows.reduce((acc, r) => acc + r.count, 0);
}

async function loadProductionStats(params: {
  granularity: StatsGranularity;
  from?: string;
  to?: string;
}): Promise<StatsRow[]> {
  const result = await fetchClearVinProductionStats(params);
  if (!result.success) {
    throw new Error(result.error);
  }
  return result.data;
}

export function AccountActivityClient() {
  // Dates must be set in useEffect — `new Date()` during prerender fails Next.js Cache Components.
  const [today, setToday] = useState<Date | null>(null);
  const [dailyTotal, setDailyTotal] = useState<number | null>(null);
  const [weeklyTotal, setWeeklyTotal] = useState<number | null>(null);
  const [monthlyTotal, setMonthlyTotal] = useState<number | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState("");

  const [granularity, setGranularity] = useState<StatsGranularity>("day");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [tableRows, setTableRows] = useState<StatsRow[]>([]);
  const [tableLoading, setTableLoading] = useState(true);
  const [tableError, setTableError] = useState("");

  const [reportId, setReportId] = useState("");
  const [reportFormat, setReportFormat] = useState<"html" | "pdf">("html");
  const [locale, setLocale] = useState("");
  const [fetchBusy, setFetchBusy] = useState(false);
  const [fetchMessage, setFetchMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [fetchedHtml, setFetchedHtml] = useState<string | null>(null);
  const [pdfObjectUrl, setPdfObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    const now = new Date();
    setToday(now);
    setFromDate(formatDateISO(addDays(now, -30)));
    setToDate(formatDateISO(now));
  }, []);

  useEffect(() => {
    return () => {
      if (pdfObjectUrl) URL.revokeObjectURL(pdfObjectUrl);
    };
  }, [pdfObjectUrl]);

  const loadSummary = useCallback(async () => {
    if (!today) return;
    setSummaryLoading(true);
    setSummaryError("");
    try {
      const dayStr = formatDateISO(today);
      const dayTo = formatDateISO(addDays(today, 1));
      const weekFrom = formatDateISO(startOfWeek(today));
      const weekTo = formatDateISO(addDays(today, 1));
      const monthFrom = formatDateISO(startOfMonth(today));
      const monthTo = formatDateISO(startOfNextMonth(today));

      const [daily, weekly, monthly] = await Promise.all([
        loadProductionStats({
          granularity: "day",
          from: dayStr,
          to: dayTo,
        }),
        loadProductionStats({
          granularity: "day",
          from: weekFrom,
          to: weekTo,
        }),
        loadProductionStats({
          granularity: "month",
          from: monthFrom,
          to: monthTo,
        }),
      ]);

      setDailyTotal(sumCounts(daily));
      setWeeklyTotal(sumCounts(weekly));
      setMonthlyTotal(sumCounts(monthly));
    } catch (e) {
      const msg =
        e instanceof Error ? e.message : "Could not load summary cards.";
      setSummaryError(msg);
      setDailyTotal(null);
      setWeeklyTotal(null);
      setMonthlyTotal(null);
    } finally {
      setSummaryLoading(false);
    }
  }, [today]);

  const loadTable = useCallback(async () => {
    if (!fromDate || !toDate) return;
    setTableLoading(true);
    setTableError("");
    try {
      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(fromDate) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(toDate)
      ) {
        throw new Error("From and To must use YYYY-MM-DD format.");
      }
      const rows = await loadProductionStats({
        granularity,
        from: fromDate,
        to: toDate,
      });
      setTableRows(rows);
    } catch (e) {
      const msg =
        e instanceof Error ? e.message : "Could not load activity table.";
      setTableError(msg);
      setTableRows([]);
    } finally {
      setTableLoading(false);
    }
  }, [fromDate, toDate, granularity]);

  useEffect(() => {
    void loadSummary();
  }, [loadSummary]);

  useEffect(() => {
    void loadTable();
  }, [loadTable]);

  const handleFetchReportCopy = async () => {
    const id = reportId.trim();
    if (!id) {
      setFetchMessage({
        type: "error",
        text: "Enter the ClearVIN Report ID to re-fetch a copy.",
      });
      return;
    }

    setFetchBusy(true);
    setFetchMessage(null);
    setFetchedHtml(null);
    if (pdfObjectUrl) {
      URL.revokeObjectURL(pdfObjectUrl);
      setPdfObjectUrl(null);
    }

    try {
      const search = new URLSearchParams();
      search.set("reportId", id);
      search.set("format", reportFormat);
      if (locale.trim()) search.set("locale", locale.trim());

      const res = await fetch(`/api/clearvin/report?${search.toString()}`);
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as {
          message?: string;
        };
        throw new Error(
          typeof json.message === "string"
            ? json.message
            : "Failed to fetch report copy.",
        );
      }

      if (reportFormat === "pdf") {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        setPdfObjectUrl(url);
        setFetchMessage({
          type: "success",
          text: "PDF ready — no additional credit was consumed.",
        });
      } else {
        const html = await res.text();
        setFetchedHtml(html);
        setFetchMessage({
          type: "success",
          text: "Report loaded — no additional credit was consumed.",
        });
      }
    } catch (e) {
      setFetchMessage({
        type: "error",
        text: e instanceof Error ? e.message : "Please try again.",
      });
    } finally {
      setFetchBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-10">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-accent">
          <Activity className="size-5" />
          ClearVIN account activity
        </div>
        <h1 className="text-3xl font-bold text-foreground md:text-4xl">
          Production usage
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
          Live credit-consuming report counts from the ClearVIN production stats
          API. Test-token activity is never included.
        </p>
        <p className="text-xs text-muted-foreground">
          <Link href="/" className="underline hover:text-accent">
            Back to home
          </Link>
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Summary</h2>
        {summaryError ? (
          <div className="flex gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-foreground">
            <AlertTriangle className="size-5 shrink-0 text-destructive" />
            <div>
              <p>{summaryError}</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => void loadSummary()}
              >
                Retry
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <CalendarDays className="size-4" />
                  Today
                </CardDescription>
                <CardTitle className="text-3xl">
                  {summaryLoading ? (
                    <Loader2 className="size-7 animate-spin text-accent" />
                  ) : (
                    (dailyTotal ?? "—")
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                granularity=day · today
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <CalendarRange className="size-4" />
                  This week
                </CardDescription>
                <CardTitle className="text-3xl">
                  {summaryLoading ? (
                    <Loader2 className="size-7 animate-spin text-accent" />
                  ) : (
                    (weeklyTotal ?? "—")
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                granularity=day · Mon–today
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                  <Activity className="size-4" />
                  This month
                </CardDescription>
                <CardTitle className="text-3xl">
                  {summaryLoading ? (
                    <Loader2 className="size-7 animate-spin text-accent" />
                  ) : (
                    (monthlyTotal ?? "—")
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                granularity=month · current month
              </CardContent>
            </Card>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">
          Activity by period
        </h2>
        <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 shadow-sm md:flex-row md:items-end">
          <div className="min-w-[140px] flex-1 space-y-2">
            <Label htmlFor="granularity">Granularity</Label>
            <select
              id="granularity"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              value={granularity}
              onChange={(e) =>
                setGranularity(e.target.value as StatsGranularity)
              }
            >
              <option value="day">Day</option>
              <option value="month">Month</option>
              <option value="year">Year</option>
            </select>
          </div>
          <div className="flex-1 space-y-2">
            <Label htmlFor="fromDate">From (YYYY-MM-DD)</Label>
            <Input
              id="fromDate"
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>
          <div className="flex-1 space-y-2">
            <Label htmlFor="toDate">To (YYYY-MM-DD)</Label>
            <Input
              id="toDate"
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
          <Button
            onClick={() => void loadTable()}
            disabled={tableLoading}
            className="font-semibold"
          >
            {tableLoading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Loading…
              </>
            ) : (
              "Apply filters"
            )}
          </Button>
        </div>

        {tableError ? (
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-foreground">
            {tableError}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/40 text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Report count</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {tableLoading ? (
                  <tr>
                    <td colSpan={3} className="px-4 py-10 text-center">
                      <Loader2 className="inline-block size-6 animate-spin text-accent" />
                    </td>
                  </tr>
                ) : tableRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-10 text-center text-muted-foreground"
                    >
                      No production activity for this period.
                    </td>
                  </tr>
                ) : (
                  tableRows.map((row) => (
                    <tr
                      key={row.date}
                      className="border-b last:border-0 hover:bg-muted/30"
                    >
                      <td className="px-4 py-3 font-medium text-foreground">
                        {row.date}
                      </td>
                      <td className="px-4 py-3">{row.count}</td>
                      <td className="px-4 py-3">
                        <span
                          className={
                            row.count > 0
                              ? "inline-flex rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800"
                              : "inline-flex rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground"
                          }
                        >
                          {row.count > 0 ? "Active" : "None"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="space-y-4 pb-8">
        <div className="flex items-center gap-2">
          <FileSearch className="size-5 text-accent" />
          <h2 className="text-lg font-semibold text-foreground">
            Fetch Report Copy
          </h2>
        </div>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Re-download a previously ordered ClearVIN report by its Report ID. No
          additional credit is consumed.
        </p>

        <Card>
          <CardContent className="space-y-4 pt-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="reportId">ClearVIN Report ID</Label>
                <Input
                  id="reportId"
                  placeholder="Enter report ID"
                  value={reportId}
                  onChange={(e) => setReportId(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reportFormat">Format</Label>
                <select
                  id="reportFormat"
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  value={reportFormat}
                  onChange={(e) =>
                    setReportFormat(e.target.value as "html" | "pdf")
                  }
                >
                  <option value="html">HTML</option>
                  <option value="pdf">PDF</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="locale">Locale (optional)</Label>
                <Input
                  id="locale"
                  placeholder="e.g. es"
                  value={locale}
                  onChange={(e) => setLocale(e.target.value)}
                />
              </div>
            </div>
            <Button
              onClick={() => void handleFetchReportCopy()}
              disabled={fetchBusy}
              className="font-semibold"
            >
              {fetchBusy ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Fetching…
                </>
              ) : (
                "Fetch Report"
              )}
            </Button>
            {fetchMessage ? (
              <p
                className={
                  fetchMessage.type === "error"
                    ? "flex items-start gap-2 text-sm text-destructive"
                    : "flex items-start gap-2 text-sm text-green-700"
                }
                role="status"
              >
                {fetchMessage.type === "error" ? (
                  <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                )}
                {fetchMessage.text}
              </p>
            ) : null}
          </CardContent>
        </Card>

        {pdfObjectUrl ? (
          <div className="space-y-3 rounded-xl border bg-card p-4 shadow-sm">
            <p className="text-sm font-medium text-foreground">PDF ready</p>
            <a
              href={pdfObjectUrl}
              download={`clearvin-report-${reportId.trim() || "copy"}.pdf`}
              className="inline-flex text-sm font-semibold text-accent underline"
            >
              Download PDF
            </a>
            <iframe
              title="ClearVIN report PDF"
              src={pdfObjectUrl}
              className="h-[70vh] w-full rounded-lg border"
            />
          </div>
        ) : null}

        {fetchedHtml ? (
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <div className="border-b bg-muted/40 px-4 py-2 text-sm font-medium text-foreground">
              Report preview (HTML)
            </div>
            <iframe
              title="ClearVIN report HTML"
              srcDoc={fetchedHtml}
              className="h-[70vh] w-full border-0 bg-white"
              sandbox="allow-same-origin allow-scripts allow-popups allow-downloads"
            />
          </div>
        ) : null}
      </section>
    </div>
  );
}
