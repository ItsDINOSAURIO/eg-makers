"use client";

import type { DatabaseProduct } from "@eg-makers/database";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";

type QuoteRequestFormProps = {
  hasRequiredFieldsError: boolean;
  hasSuccessMessage: boolean;
  products: DatabaseProduct[];
};

const invalidClasses = [
  "border-red-500",
  "ring-2",
  "ring-red-100",
  "focus:border-red-500",
];

function setFieldInvalid(
  field: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
) {
  field.setAttribute("aria-invalid", "true");
  field.classList.add(...invalidClasses);

  const form = field.form;
  const message = form?.querySelector(
    `[data-required-message="${field.name}"]`,
  );

  message?.classList.remove("hidden");
}

function clearFieldInvalid(
  field: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
) {
  field.removeAttribute("aria-invalid");
  field.classList.remove(...invalidClasses);

  const form = field.form;
  const message = form?.querySelector(
    `[data-required-message="${field.name}"]`,
  );

  message?.classList.add("hidden");
}

function getRequiredFields(form: HTMLFormElement) {
  return Array.from(
    form.querySelectorAll<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >("[data-required-field='true']"),
  );
}

function getInvalidFields(
  fields: Array<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
) {
  return fields.filter((field) => !field.value.trim());
}

export function QuoteRequestForm({
  hasRequiredFieldsError,
  hasSuccessMessage,
  products,
}: QuoteRequestFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [showRequiredAlert, setShowRequiredAlert] = useState(
    hasRequiredFieldsError,
  );
  const [showSuccessAlert, setShowSuccessAlert] = useState(hasSuccessMessage);

  useEffect(() => {
    if (!hasRequiredFieldsError || !formRef.current) {
      return;
    }

    getRequiredFields(formRef.current).forEach(setFieldInvalid);
  }, [hasRequiredFieldsError]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const requiredFields = getRequiredFields(form);
    const invalidFields = getInvalidFields(requiredFields);

    requiredFields.forEach((field) => {
      if (field.value.trim()) {
        clearFieldInvalid(field);
      }
    });

    invalidFields.forEach(setFieldInvalid);

    if (invalidFields.length > 0) {
      event.preventDefault();
      setShowSuccessAlert(false);
      setShowRequiredAlert(true);
      invalidFields[0].focus();
    }
  }

  return (
    <>
      {showRequiredAlert ? (
        <div className="fixed right-5 top-5 z-[100] max-w-sm rounded-2xl border border-red-200 bg-white px-5 py-4 text-sm font-bold text-red-700 shadow-2xl shadow-red-950/10">
          Hay campos obligatorios pendientes. Revisa las zonas marcadas en rojo.
        </div>
      ) : null}
      {showSuccessAlert ? (
        <div className="fixed right-5 top-5 z-[100] max-w-sm rounded-2xl border border-emerald-200 bg-white px-5 py-4 text-sm font-bold text-emerald-700 shadow-2xl shadow-emerald-950/10">
          Cotización registrada localmente. Ya puede revisarse desde el
          administrador.
        </div>
      ) : null}
      <form
        action="/api/cotizaciones"
        className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm"
        method="post"
        noValidate
        ref={formRef}
        onInput={(event) => {
          const field = event.target;

          if (
            field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement ||
            field instanceof HTMLSelectElement
          ) {
            if (field.value.trim()) {
              clearFieldInvalid(field);
            }
          }

          const form = event.currentTarget;
          const invalidFields = getInvalidFields(getRequiredFields(form));

          if (invalidFields.length === 0) {
            setShowRequiredAlert(false);
          }
        }}
        onSubmit={handleSubmit}
      >
        <p className="mb-5 text-xs font-bold text-stone-500">
          Los campos marcados con <span className="text-red-600">*</span> son
          obligatorios.
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold text-stone-700">
            Nombre <span className="text-red-600">*</span>
            <input
              data-required-field="true"
              name="customerName"
              className="rounded-2xl border border-stone-200 px-4 py-3 outline-none transition focus:border-stone-950"
              placeholder="Tu nombre"
            />
            <span
              className="hidden text-xs font-bold text-red-600"
              data-required-message="customerName"
            >
              Esta zona es obligatoria.
            </span>
          </label>
          <label className="grid gap-2 text-sm font-bold text-stone-700">
            Correo electrónico <span className="text-red-600">*</span>
            <input
              data-required-field="true"
              type="email"
              name="email"
              className="rounded-2xl border border-stone-200 px-4 py-3 outline-none transition focus:border-stone-950"
              placeholder="correo@ejemplo.com"
            />
            <span
              className="hidden text-xs font-bold text-red-600"
              data-required-message="email"
            >
              Esta zona es obligatoria.
            </span>
          </label>
          <label className="grid gap-2 text-sm font-bold text-stone-700">
            Teléfono
            <input
              name="phone"
              className="rounded-2xl border border-stone-200 px-4 py-3 outline-none transition focus:border-stone-950"
              placeholder="Opcional"
            />
          </label>
          <label className="grid gap-2 text-sm font-bold text-stone-700">
            Producto base
            <select
              name="productId"
              className="rounded-2xl border border-stone-200 px-4 py-3 outline-none transition focus:border-stone-950"
              defaultValue=""
            >
              <option value="">Idea personalizada</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="mt-5 grid gap-2 text-sm font-bold text-stone-700">
          Detalles <span className="text-red-600">*</span>
          <textarea
            data-required-field="true"
            name="message"
            rows={7}
            className="rounded-2xl border border-stone-200 px-4 py-3 outline-none transition focus:border-stone-950"
            placeholder="Ejemplo: maceta de personaje, color verde, tamaño de escritorio, entrega para cumpleaños..."
          />
          <span
            className="hidden text-xs font-bold text-red-600"
            data-required-message="message"
          >
            Esta zona es obligatoria.
          </span>
        </label>
        <button
          type="submit"
          className="mt-6 w-full rounded-full bg-stone-950 px-6 py-4 text-sm font-black text-white transition hover:bg-stone-700"
        >
          Registrar cotización local
        </button>
        <p className="mt-4 text-center text-xs font-medium text-stone-500">
          SQLite es local: los datos se guardan en este equipo, no en un
          proveedor externo.
        </p>
      </form>
    </>
  );
}
