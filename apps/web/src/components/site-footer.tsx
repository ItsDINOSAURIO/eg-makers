import Link from "next/link";

// Pie de página compartido.
// Resume el estado actual del proyecto y ofrece enlaces útiles sin depender
// todavía de información cargada desde una base de datos.

const footerLinks = [
  { href: "/catalogo", label: "Catálogo" },
  { href: "/cotiza", label: "Solicitar cotización" },
  { href: "/contactanos", label: "Contacto" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-stone-950 text-stone-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-[1.4fr_1fr] lg:px-8">
        <div>
          <p className="text-lg font-black text-white">EG Makers</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-stone-400">
            Tienda creativa para piezas personalizadas. Esta versión prepara la
            experiencia pública antes de conectar el administrador y la base de
            datos.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 sm:justify-end">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold transition hover:border-white/30 hover:bg-white/10"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
