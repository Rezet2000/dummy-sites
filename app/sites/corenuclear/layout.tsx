import type { Metadata } from "next";
import { SiteShell } from "../_components/site-shell";

export const metadata: Metadata = {
  title: "CoreNuclear Power — Document Center",
};

export default function CorenuclearLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteShell slug="corenuclear">{children}</SiteShell>;
}
