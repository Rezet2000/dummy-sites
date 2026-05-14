export type BrandSlug =
  | "helios"
  | "northwind"
  | "petrovantage"
  | "voltaic"
  | "corenuclear";

export type Brand = {
  slug: BrandSlug;
  name: string;
  tagline: string;
  difficulty: string;
  accent: {
    bg: string;
    text: string;
    border: string;
    button: string;
    buttonHover: string;
    chip: string;
    pageBg: string;
    cardBg: string;
  };
};

export const BRANDS: Brand[] = [
  {
    slug: "helios",
    name: "Helios Solar Co.",
    tagline: "Sun-forward residential solar billing.",
    difficulty: "Deep navigation",
    accent: {
      bg: "bg-amber-500",
      text: "text-amber-950",
      border: "border-amber-300",
      button: "bg-amber-500 text-amber-950",
      buttonHover: "hover:bg-amber-400",
      chip: "bg-amber-100 text-amber-900",
      pageBg: "bg-amber-50",
      cardBg: "bg-white",
    },
  },
  {
    slug: "northwind",
    name: "NorthWind Energy",
    tagline: "Offshore wind for the North Atlantic grid.",
    difficulty: "Infinite scroll",
    accent: {
      bg: "bg-teal-600",
      text: "text-teal-50",
      border: "border-teal-300",
      button: "bg-teal-600 text-white",
      buttonHover: "hover:bg-teal-500",
      chip: "bg-teal-100 text-teal-900",
      pageBg: "bg-slate-50",
      cardBg: "bg-white",
    },
  },
  {
    slug: "petrovantage",
    name: "PetroVantage Oil & Gas",
    tagline: "Upstream operations & commercial billing.",
    difficulty: "Filters required",
    accent: {
      bg: "bg-zinc-900",
      text: "text-amber-50",
      border: "border-zinc-700",
      button: "bg-amber-500 text-zinc-900",
      buttonHover: "hover:bg-amber-400",
      chip: "bg-zinc-200 text-zinc-900",
      pageBg: "bg-zinc-100",
      cardBg: "bg-white",
    },
  },
  {
    slug: "voltaic",
    name: "Voltaic Grid",
    tagline: "Distributed electric utility, statement portal.",
    difficulty: "Non-obvious download",
    accent: {
      bg: "bg-violet-700",
      text: "text-violet-50",
      border: "border-violet-300",
      button: "bg-violet-700 text-white",
      buttonHover: "hover:bg-violet-600",
      chip: "bg-violet-100 text-violet-900",
      pageBg: "bg-violet-50",
      cardBg: "bg-white",
    },
  },
  {
    slug: "corenuclear",
    name: "CoreNuclear Power",
    tagline: "Base-load nuclear generation, document center.",
    difficulty: "Tabs + accordion + actions menu",
    accent: {
      bg: "bg-emerald-800",
      text: "text-emerald-50",
      border: "border-emerald-300",
      button: "bg-emerald-700 text-white",
      buttonHover: "hover:bg-emerald-600",
      chip: "bg-emerald-100 text-emerald-900",
      pageBg: "bg-slate-100",
      cardBg: "bg-white",
    },
  },
];

export function brand(slug: BrandSlug): Brand {
  const b = BRANDS.find((b) => b.slug === slug);
  if (!b) throw new Error(`Unknown brand: ${slug}`);
  return b;
}
