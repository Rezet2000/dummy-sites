import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SLUGS = ["helios", "northwind", "petrovantage", "voltaic", "corenuclear"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const match = /^\/sites\/([^/]+)(?:\/(.*))?$/.exec(pathname);
  if (!match) return NextResponse.next();

  const slug = match[1];
  const rest = match[2] ?? "";
  if (!SLUGS.includes(slug)) return NextResponse.next();
  if (rest.startsWith("login")) return NextResponse.next();

  const cookie = request.cookies.get(`auth_${slug}`);
  if (cookie?.value === "1") return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/sites/${slug}/login`;
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/sites/:slug*"],
};
