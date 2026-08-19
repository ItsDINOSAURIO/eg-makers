import type { DatabaseCategory, DatabaseProduct } from "@eg-makers/database";
import Link from "next/link";
import type { CSSProperties } from "react";

type ProductCardProps = {
  product: DatabaseProduct;
  category?: DatabaseCategory;
};

export function formatPrice(price: number) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(price);
}

export function ProductCard({ product, category }: ProductCardProps) {
  const theme = category
    ? {
        background: category.themeBackground,
        foreground: category.themeForeground,
        accent: category.themeAccent,
      }
    : {
        background: "#f5f5f4",
        foreground: "#1c1917",
        accent: "#78716c",
      };

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div
        className="relative min-h-52 p-6"
        style={
          {
            background: theme.background,
            color: theme.foreground,
            "--card-accent": theme.accent,
          } as CSSProperties
        }
      >
        <div className="absolute right-5 top-5 z-10 rounded-full bg-white/70 px-3 py-1 text-xs font-black uppercase tracking-[0.2em]">
          {product.categoryName}
        </div>
        {product.imageUrl ? (
          <>
            <div
              aria-label={product.imageAlt ?? product.name}
              className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
              role="img"
              style={{ backgroundImage: `url(${product.imageUrl})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
          </>
        ) : (
          <>
            <div className="absolute bottom-6 left-6 h-20 w-20 rounded-[2rem] bg-[var(--card-accent)] opacity-85 transition group-hover:rotate-12 group-hover:scale-110" />
            <div className="absolute bottom-12 right-10 h-24 w-24 rounded-full border-2 border-current/20" />
          </>
        )}
      </div>
      <div className="p-6">
        <p className="text-sm font-bold text-stone-500">{product.tagline}</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight text-stone-950">
          {product.name}
        </h2>
        <p className="mt-3 text-sm leading-6 text-stone-600">
          {product.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-semibold text-stone-500">
            Desde{" "}
            <strong className="text-base text-stone-950">
              {formatPrice(product.priceFrom)}
            </strong>
          </span>
          <Link
            href={`/cotiza?producto=${product.id}`}
            className="rounded-full bg-stone-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-stone-700"
          >
            Cotizar
          </Link>
        </div>
      </div>
    </article>
  );
}
