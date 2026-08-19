"use client";

import type { FormEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type RequiredAdminFormProps = {
  action: string;
  children: ReactNode;
  className?: string;
  initialAlert?: boolean;
  method?: "post";
};

const invalidClasses = [
  "border-red-500",
  "ring-2",
  "ring-red-100",
  "focus:border-red-500",
];

function setFieldInvalid(field: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) {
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

export function RequiredAdminForm({
  action,
  children,
  className,
  initialAlert = false,
  method = "post",
}: RequiredAdminFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [showAlert, setShowAlert] = useState(initialAlert);

  useEffect(() => {
    if (!initialAlert || !formRef.current) {
      return;
    }

    const requiredFields = getRequiredFields(formRef.current);
    requiredFields.forEach(setFieldInvalid);
  }, [initialAlert]);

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
      setShowAlert(true);
      invalidFields[0].focus();
    }
  }

  return (
    <>
      {showAlert ? (
        <div className="fixed right-5 top-5 z-[100] max-w-sm rounded-2xl border border-red-200 bg-white px-5 py-4 text-sm font-bold text-red-700 shadow-2xl shadow-red-950/10">
          Hay campos obligatorios pendientes. Revisa las zonas marcadas en rojo.
        </div>
      ) : null}
      <form
        action={action}
        className={className}
        method={method}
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
            setShowAlert(false);
          }
        }}
        onSubmit={handleSubmit}
      >
        {children}
      </form>
    </>
  );
}
