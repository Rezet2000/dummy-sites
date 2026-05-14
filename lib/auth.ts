import type { BrandSlug } from "./brands";

export const DEMO_USERNAME = "demo";
export const DEMO_PASSWORD = "demo123";

export function authCookieName(slug: BrandSlug): string {
  return `auth_${slug}`;
}

export function authCookiePath(slug: BrandSlug): string {
  return `/sites/${slug}`;
}
