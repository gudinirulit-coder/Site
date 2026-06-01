/** Поле телефона с постоянным префиксом +7 (не placeholder). */

export function initPhoneField(container: HTMLElement): HTMLInputElement {
  const input = container.querySelector<HTMLInputElement>(".phone-input__field");
  if (!input) throw new Error("phone input not found");

  input.addEventListener("input", () => {
    let digits = input.value.replace(/\D/g, "");
    if (digits.startsWith("7") || digits.startsWith("8")) {
      digits = digits.slice(1);
    }
    input.value = digits.slice(0, 10);
  });

  input.addEventListener("paste", (e) => {
    e.preventDefault();
    const pasted = (e.clipboardData?.getData("text") || "").replace(/\D/g, "");
    let digits = pasted;
    if (digits.startsWith("7") || digits.startsWith("8")) digits = digits.slice(1);
    input.value = digits.slice(0, 10);
  });

  return input;
}

export function getPhoneE164(input: HTMLInputElement): string {
  let digits = input.value.replace(/\D/g, "");
  if (digits.startsWith("7") || digits.startsWith("8")) digits = digits.slice(1);
  return `+7${digits.slice(0, 10)}`;
}

export function resetPhoneField(input: HTMLInputElement): void {
  input.value = "";
}
