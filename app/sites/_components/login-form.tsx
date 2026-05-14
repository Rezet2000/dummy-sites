import { loginAction } from "@/lib/auth-actions";
import { brand, type BrandSlug } from "@/lib/brands";

export function LoginForm({
  slug,
  error,
}: {
  slug: BrandSlug;
  error?: boolean;
}) {
  const b = brand(slug);
  return (
    <div className={`flex min-h-[60vh] items-center justify-center`}>
      <form
        action={loginAction.bind(null, slug)}
        className={`w-full max-w-sm space-y-4 rounded-lg ${b.accent.cardBg} p-6 shadow-sm border ${b.accent.border}`}
      >
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Sign in</h2>
          <p className="mt-1 text-sm text-slate-600">
            Use the demo credentials shown on the landing page.
          </p>
        </div>

        {error && (
          <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            Invalid username or password.
          </div>
        )}

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700">
            Username
          </span>
          <input
            type="text"
            name="username"
            autoComplete="username"
            required
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700">
            Password
          </span>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
            className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none"
          />
        </label>

        <button
          type="submit"
          className={`w-full rounded ${b.accent.button} px-4 py-2 text-sm font-semibold ${b.accent.buttonHover}`}
        >
          Sign in
        </button>
      </form>
    </div>
  );
}
