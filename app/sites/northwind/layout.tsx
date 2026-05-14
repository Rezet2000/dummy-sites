import type { Metadata } from "next";
import { SiteShell } from "../_components/site-shell";

export const metadata: Metadata = {
  title: "NorthWind Energy — Client Portal",
};

export default function NorthwindLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteShell slug="northwind">{children}</SiteShell>;
}
