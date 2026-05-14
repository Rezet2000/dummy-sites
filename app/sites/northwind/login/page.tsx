import { LoginForm } from "../../_components/login-form";

export default async function NorthwindLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;
  return <LoginForm slug="northwind" error={Boolean(sp.error)} />;
}
