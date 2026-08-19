import {
  listCategories,
  listProducts,
  type DatabaseCategory,
  type DatabaseProduct,
} from "@eg-makers/database";

export const processSteps = [
  "Elige una categoría o comparte tu idea.",
  "Definimos tamaño, colores, texto y fecha ideal.",
  "Recibes cotización y confirmas el diseño.",
  "Fabricamos, revisamos y coordinamos la entrega.",
];

export function getCatalogData() {
  const categories = listCategories();
  const products = listProducts();

  return {
    categories,
    products,
    featuredProducts: products.filter((product) => product.isFeatured === 1),
  };
}

export function countProductsByCategory(
  products: DatabaseProduct[],
  categorySlug: string,
) {
  return products.filter((product) => product.categorySlug === categorySlug)
    .length;
}

export function findCategoryBySlug(
  categories: DatabaseCategory[],
  categorySlug: string,
) {
  return categories.find((category) => category.slug === categorySlug);
}

export function getProductsByCategory(
  products: DatabaseProduct[],
  categorySlug: string,
) {
  return products.filter((product) => product.categorySlug === categorySlug);
}
