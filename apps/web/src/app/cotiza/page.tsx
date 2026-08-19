import { listCategories, listProducts } from "@eg-makers/database";
import { QuoteRequestForm } from "../../components/quote-request-form";

type QuotePageProps = {
  searchParams: Promise<{
    enviado?: string;
    error?: string;
    producto?: string;
  }>;
};

export default async function QuotePage({ searchParams }: QuotePageProps) {
  const categories = listCategories();
  const products = listProducts();
  const params = await searchParams;
  const hasSuccessMessage = params.enviado === "1";
  const hasRequiredFieldsError = params.error === "campos-obligatorios";
  const selectedProductId = params.producto ? Number(params.producto) : undefined;
  const selectedProduct = products.find(
    (product) => product.id === selectedProductId,
  );

  return (
    <main className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <section>
        <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-500">
          Cotización
        </p>
        <h1 className="mt-3 text-5xl font-black tracking-[-0.05em] text-stone-950">
          Cuéntanos qué quieres crear.
        </h1>
        <p className="mt-5 text-lg leading-8 text-stone-600">
          Este formulario guarda la solicitud en la base SQLite local. El
          administrador puede verla desde el módulo de cotizaciones usando la
          misma base de datos.
        </p>
        <div className="mt-8 rounded-[2rem] bg-stone-950 p-6 text-white">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-stone-400">
            Recomendación
          </p>
          <p className="mt-3 text-2xl font-black tracking-tight">
            Incluye tamaño, fecha ideal, colores y referencias.
          </p>
        </div>
      </section>

      <QuoteRequestForm
        categories={categories}
        hasRequiredFieldsError={hasRequiredFieldsError}
        hasSuccessMessage={hasSuccessMessage}
        products={products}
        selectedProductId={selectedProduct?.id}
        selectedProductType={selectedProduct?.categorySlug}
      />
    </main>
  );
}
