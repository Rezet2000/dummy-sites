"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { BrandSlug } from "./brands";
import {
  DEMO_PASSWORD,
  DEMO_USERNAME,
  authCookieName,
  authCookiePath,
} from "./auth";

export async function loginAction(slug: BrandSlug, formData: FormData) {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    redirect(`/sites/${slug}/login?error=1`);
  }

  const store = await cookies();
  store.set(authCookieName(slug), "1", {
    httpOnly: true,
    sameSite: "lax",
    path: authCookiePath(slug),
  });

  redirect(`/sites/${slug}`);
}

export async function logoutAction(slug: BrandSlug) {
  const store = await cookies();
  store.delete({ name: authCookieName(slug), path: authCookiePath(slug) });
  redirect(`/sites/${slug}/login`);
}
