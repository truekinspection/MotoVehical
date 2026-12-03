"use client";

import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { DummyReport } from "@/lib/dummy-report";

type ReportViewProps = {
  report: DummyReport;
  eyebrow?: string;
  showActions?: boolean;
};

export function ReportView({
  report,
  eyebrow = "MotoVehical Report",
  showActions = true,
}: ReportViewProps) {
  function downloadJson() {
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `motovehical-report-${report.vin}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-0 bg-brand-blue-ghost/40 pb-16">
      <div className="border-b bg-background">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-8">
          <div>
            <p className="text-sm text-muted-foreground">{eyebrow}</p>
            <h1 className="text-2xl font-bold tracking-tight">
              {report.vehicle.year} {report.vehicle.make} {report.vehicle.model}
            </h1>
            <p className="mt-1 font-mono text-sm text-accent">{report.vin}</p>
          </div>
          {showActions ? (
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                className="rounded-full font-bold"
                onClick={downloadJson}
              >
                <Download />
                Download report
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/#get-report" />}
                variant="outline"
                className="rounded-full"
              >
                Get your report
              </Button>
            </div>
          ) : null}
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-5 px-5 pt-8 md:px-8">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="size-4 text-accent" />
              Summary
            </CardTitle>
            <CardDescription>
              Prepared for {report.name} · {report.email}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Owners" value={String(report.summary.owners)} />
            <Stat label="Accidents" value={String(report.summary.accidents)} />
            <Stat label="Recalls" value={String(report.summary.recalls)} />
            <Stat
              label="Market value"
              value={`$${report.summary.marketValue.toLocaleString()}`}
            />
          </CardContent>
        </Card>

        <div className="grid gap-5 lg:grid-cols-2">
          <Section title="Vehicle specs">
            <ul className="space-y-2 text-sm">
              <li>Trim: {report.vehicle.trim}</li>
              <li>Body: {report.vehicle.body}</li>
              <li>Engine: {report.vehicle.engine}</li>
              <li>Drivetrain: {report.vehicle.drivetrain}</li>
              <li>Fuel: {report.vehicle.fuel}</li>
            </ul>
          </Section>

          <Section title="Title & theft">
            <div className="mb-3 flex flex-wrap gap-2">
              {report.summary.titleBrands.map((brand) => (
                <Badge key={brand} variant="secondary">
                  {brand}
                </Badge>
              ))}
              <Badge variant="outline">
                Theft records: {report.summary.theftRecords}
              </Badge>
            </div>
            <ul className="space-y-2 text-sm">
              {report.titles.map((row) => (
                <li key={`${row.date}-${row.state}`}>
                  {row.date} · {row.state} · {row.brand} ({row.source})
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Odometer">
            <ul className="space-y-2 text-sm">
              {report.odometer.map((row) => (
                <li key={row.date}>
                  {row.date}: {row.reading.toLocaleString()} mi · {row.source}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Ownership">
            <ul className="space-y-2 text-sm">
              {report.ownership.map((row) => (
                <li key={row.owner}>
                  {row.owner} · {row.type} · {row.state} · {row.purchased} (
                  {row.duration})
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Accidents & damage">
            <ul className="space-y-2 text-sm">
              {report.accidents.map((row) => (
                <li key={row.date}>
                  {row.date}: {row.type} · {row.severity} · {row.estimate}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Recalls">
            <ul className="space-y-2 text-sm">
              {report.recalls.map((row) => (
                <li key={row.id}>
                  {row.id}: {row.campaign} · {row.status}
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-secondary/60 p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-bold text-foreground">{value}</p>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
