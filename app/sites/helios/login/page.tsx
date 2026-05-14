import { LoginForm } from "../../_components/login-form";

export default async function HeliosLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;
  return <LoginForm slug="helios" error={Boolean(sp.error)} />;
}
