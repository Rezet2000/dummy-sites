import Link from "next/link";
import { cookies } from "next/headers";
import { authCookieName } from "@/lib/auth";
import { brand, type BrandSlug } from "@/lib/brands";
import { logoutAction } from "@/lib/auth-actions";

export async function SiteHeader({ slug }: { slug: BrandSlug }) {
  const b = brand(slug);
  const store = await cookies();
  const authed = store.get(authCookieName(slug))?.value === "1";

  return (
    <header className={`${b.accent.bg} ${b.accent.text}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href={`/sites/${slug}`} className="flex items-center gap-3">
          <span className={`grid h-8 w-8 place-items-center rounded ${b.accent.cardBg} text-slate-900 font-bold`}>
            {b.name[0]}
          </span>
          <span className="text-lg font-semibold tracking-tight">{b.name}</span>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="opacity-70 hover:opacity-100">
            ← All portals
          </Link>
          {authed ? (
            <form action={logoutAction.bind(null, slug)}>
              <button
                type="submit"
                className={`${b.accent.cardBg} text-slate-900 rounded px-3 py-1.5 text-sm font-medium hover:opacity-90`}
              >
                Sign out
              </button>
            </form>
          ) : (
            <Link
              href={`/sites/${slug}/login`}
              className={`${b.accent.cardBg} text-slate-900 rounded px-3 py-1.5 text-sm font-medium hover:opacity-90`}
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
