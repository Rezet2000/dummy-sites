import { LoginForm } from "../../_components/login-form";

export default async function CorenuclearLogin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;
  return <LoginForm slug="corenuclear" error={Boolean(sp.error)} />;
}
