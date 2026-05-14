import Link from "next/link";

export function Crumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav className="mb-6 text-sm text-slate-500">
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && <span className="mx-2 text-slate-300">/</span>}
          {item.href ? (
            <Link href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className="text-slate-700">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
