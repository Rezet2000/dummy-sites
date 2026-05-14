import type { Metadata } from "next";
import { SiteShell } from "../_components/site-shell";

export const metadata: Metadata = {
  title: "Voltaic Grid — Statements",
};

export default function VoltaicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteShell slug="voltaic">{children}</SiteShell>;
}
