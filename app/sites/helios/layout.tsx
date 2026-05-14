import type { Metadata } from "next";
import { SiteShell } from "../_components/site-shell";

export const metadata: Metadata = {
  title: "Helios Solar Co. — Member Portal",
};

export default function HeliosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteShell slug="helios">{children}</SiteShell>;
}
