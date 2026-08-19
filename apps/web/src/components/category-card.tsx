import Link from "next/link";
import type { CSSProperties } from "react";
import { getProductsByCategory, type Category } from "../lib/store-data";

// Tarjeta de categoría reutilizable.
// Muestra la paleta visual que después podrá configurarse desde el administrador.

type CategoryCardProps = {
  category: Category;
};

export function CategoryCard({ category }: CategoryCardProps) {
  const productsCount = getProductsByCategory(category.slug).length;

  return (
    <Link
      href={`/catalogo#${category.slug}`}
      className="group block overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div
        className="relative min-h-56 p-6"
        style={
          {
            background: category.theme.background,
            color: category.theme.foreground,
            "--category-accent": category.theme.accent,
            "--category-soft": category.theme.soft,
          } as CSSProperties
        }
      >
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[var(--category-soft)]" />
        <div className="absolute bottom-8 right-8 h-16 w-16 rounded-3xl bg-[var(--category-accent)] transition group-hover:rotate-12 group-hover:scale-110" />
        <p className="relative text-xs font-black uppercase tracking-[0.25em] opacity-70">
          {productsCount} opciones base
        </p>
        <h2 className="relative mt-12 max-w-xs text-3xl font-black tracking-tight">
          {category.name}
        </h2>
      </div>
      <p className="p-6 text-sm leading-6 text-stone-600">
        {category.description}
      </p>
    </Link>
  );
}
