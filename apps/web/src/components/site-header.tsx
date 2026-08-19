import Link from "next/link";

// Encabezado principal de la tienda pública.
// Mantiene la navegación visible en todas las rutas y evita lógica de estado
// para que el primer diseño sea fácil de leer, modificar y depurar.

const links = [
  { href: "/catalogo", label: "Catálogo" },
  { href: "/tematicas", label: "Temáticas" },
  { href: "/cotiza", label: "Cotiza" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contactanos", label: "Contacto" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-stone-950 text-sm font-black text-white shadow-sm transition group-hover:rotate-6">
            EG
          </span>
          <span>
            <span className="block text-base font-black tracking-tight text-stone-950">
              EG Makers
            </span>
            <span className="block text-xs font-medium text-stone-500">
              Diseños personalizados
            </span>
          </span>
        </Link>

        <ul className="flex flex-wrap items-center gap-2 text-sm font-semibold text-stone-600">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-full px-3 py-2 transition hover:bg-stone-100 hover:text-stone-950"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
