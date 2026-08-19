import Link from "next/link";
import type { CSSProperties } from "react";
import {
  formatPrice,
  getCategoryBySlug,
  type Product,
} from "../lib/store-data";

// Tarjeta de producto reutilizable para catálogo e inicio.
// Lee la categoría asociada al producto para pintar la paleta correspondiente.

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const category = getCategoryBySlug(product.categorySlug);
  const theme = category?.theme;
  const lowestPrice = Math.min(
    ...product.variants.map((variant) => variant.priceFrom),
  );

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div
        className="relative min-h-52 p-6"
        style={
          {
            background: theme?.background,
            color: theme?.foreground,
            "--card-accent": theme?.accent,
          } as CSSProperties
        }
      >
        <div className="absolute right-5 top-5 rounded-full bg-white/70 px-3 py-1 text-xs font-black uppercase tracking-[0.2em]">
          {category?.name}
        </div>
        <div className="absolute bottom-6 left-6 h-20 w-20 rounded-[2rem] bg-[var(--card-accent)] opacity-85 transition group-hover:rotate-12 group-hover:scale-110" />
        <div className="absolute bottom-12 right-10 h-24 w-24 rounded-full border-2 border-current/20" />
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
              {formatPrice(lowestPrice)}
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
