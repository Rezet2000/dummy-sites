import { LoginForm } from "../../_components/login-form";

export default async function PetrovantageLogin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;
  return <LoginForm slug="petrovantage" error={Boolean(sp.error)} />;
}
