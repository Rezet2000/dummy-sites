import type { Metadata } from "next";
import { SiteShell } from "../_components/site-shell";

export const metadata: Metadata = {
  title: "PetroVantage Oil & Gas — Commercial Billing",
};

export default function PetrovantageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteShell slug="petrovantage">{children}</SiteShell>;
}
