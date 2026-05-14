import { LoginForm } from "../../_components/login-form";

export default async function VoltaicLogin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;
  return <LoginForm slug="voltaic" error={Boolean(sp.error)} />;
}
