import { brand, type BrandSlug } from "@/lib/brands";
import { SiteHeader } from "./site-header";

export function SiteShell({
  slug,
  children,
}: {
  slug: BrandSlug;
  children: React.ReactNode;
}) {
  const b = brand(slug);
  return (
    <div className={`flex min-h-screen flex-col ${b.accent.pageBg}`}>
      <SiteHeader slug={slug} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        {children}
      </main>
      <footer className="mx-auto w-full max-w-6xl px-6 py-6 text-xs text-slate-500">
        © {new Date().getUTCFullYear()} {b.name}. Test fixture — not a real
        company.
      </footer>
    </div>
  );
}
