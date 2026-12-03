import type { Metadata } from "next";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { AccountActivityClient } from "./account-activity-client";

export const metadata: Metadata = {
  title: "Account Activity | MotoVehical",
  description:
    "ClearVIN production usage stats and free report re-fetch by Report ID.",
};

export default function AccountActivityPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-[50vh] items-center justify-center">
              <Loader2 className="size-8 animate-spin text-accent" />
            </div>
          }
        >
          <AccountActivityClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
