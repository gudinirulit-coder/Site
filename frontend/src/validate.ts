const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type FieldError = { id: string; message: string };

export function validateLeadForm(
  form: HTMLFormElement,
  phoneInput: HTMLInputElement,
  selectedServiceIds: number[] = []
): FieldError | null {
  const name = getInput(form, "name").value.trim();
  if (!name) return { id: "name", message: "Укажите имя" };

  const phoneDigits = phoneInput.value.replace(/\D/g, "");
  if (phoneDigits.length < 10) {
    return { id: "phone", message: "Введите номер полностью — 10 цифр после +7" };
  }

  const email = getInput(form, "email").value.trim();
  if (!email) return { id: "email", message: "Укажите почту" };
  if (!EMAIL_RE.test(email)) {
    return { id: "email", message: "Укажите корректный адрес почты" };
  }

  if (!selectedServiceIds.length) {
    return {
      id: "services-summary",
      message: "Выберите хотя бы одну услугу",
    };
  }

  if (!getSelect(form, "preferred_contact_method").value) {
    return {
      id: "preferred_contact_method",
      message: "Выберите способ связи",
    };
  }

  return null;
}

function getInput(form: HTMLFormElement, name: string): HTMLInputElement {
  return form.elements.namedItem(name) as HTMLInputElement;
}

function getSelect(form: HTMLFormElement, name: string): HTMLSelectElement {
  return form.elements.namedItem(name) as HTMLSelectElement;
}

export function setFieldError(form: HTMLFormElement, fieldId: string | null): void {
  form.querySelectorAll(".field--invalid").forEach((el) => {
    el.classList.remove("field--invalid");
  });
  if (!fieldId) return;

  const control = document.getElementById(fieldId);
  control?.closest(".field")?.classList.add("field--invalid");
  if (fieldId === "phone") {
    document.getElementById("phone-wrap")?.closest(".field")?.classList.add("field--invalid");
  }
  if (fieldId === "services-summary") {
    document.getElementById("services-field")?.classList.add("field--invalid");
    document.querySelector(".services-pane")?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }
  control?.focus();
}
