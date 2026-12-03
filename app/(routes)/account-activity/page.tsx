import type { Metadata } from "next";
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
        <AccountActivityClient />
      </main>
      <Footer />
    </>
  );
}
