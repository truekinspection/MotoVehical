import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Sample() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 md:px-8">
      <p className="text-sm text-muted-foreground">Sample Report</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">
        See a MotoVehical report before you buy
      </h1>
      <p className="mt-4 text-muted-foreground">
        Open the interactive demo report populated with dummy USA VIN data, or
        start a new check from the homepage onboarding flow.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button
          nativeButton={false}
          render={<Link href="/report-preview" />}
          className="rounded-full font-bold"
        >
          View sample preview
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
    </main>
  );
}
