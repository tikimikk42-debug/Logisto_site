/* =========================================================
   Форма заявки — валідація + відправка на Web3Forms
   Бекенду немає (GitHub Pages), тому POST іде на сторонній
   ендпоінт. Email не світиться у HTML — лист приходить на
   office@logisto.in.ua через access_key акаунта Web3Forms.
   ========================================================= */

import { t } from "./i18n";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

// Валідатор повертає ключ повідомлення (для i18n) або null, якщо все ок.
type Validator = (value: string) => string | null;

const validators: Record<string, Validator> = {
  name: (v) => (v.trim().length >= 2 ? null : "form.err.name"),
  phone: (v) => {
    const cleaned = v.replace(/[\s()-]/g, "");
    return /^\+?\d{9,15}$/.test(cleaned) ? null : "form.err.phone";
  },
  email: (v) => {
    if (v.trim() === "") return null; // опційне поле
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? null : "form.err.email";
  },
  message: (v) => (v.trim().length >= 5 ? null : "form.err.message"),
};

function setFieldError(input: HTMLElement, message: string | null): void {
  const field = input.closest(".field");
  if (!field) return;
  const errorEl = field.querySelector<HTMLElement>("[data-error]");
  field.classList.toggle("is-invalid", Boolean(message));
  if (errorEl) errorEl.textContent = message ?? "";
}

function validateField(input: HTMLInputElement | HTMLTextAreaElement): boolean {
  const validator = validators[input.name];
  if (!validator) return true;
  const errorKey = validator(input.value);
  setFieldError(input, errorKey ? t(errorKey) : null);
  return !errorKey;
}

export function initForm(): void {
  const form = document.getElementById("leadForm") as HTMLFormElement | null;
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  const fields = Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      "input[name], textarea[name]"
    )
  ).filter((el) => el.name in validators);

  // валідація "на льоту" після першої взаємодії
  fields.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.closest(".field")?.classList.contains("is-invalid")) {
        validateField(input);
      }
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "";
    status.className = "form__status";

    // honeypot: якщо заповнено — це бот, тихо "успіх"
    const honeypot = form.querySelector<HTMLInputElement>('input[name="botcheck"]');
    if (honeypot?.checked) return;

    const allValid = fields.map((f) => validateField(f)).every(Boolean);
    if (!allValid) {
      status.textContent = t("form.status.check");
      status.classList.add("is-err");
      form.querySelector<HTMLElement>(".field.is-invalid input, .field.is-invalid textarea")?.focus();
      return;
    }

    const submitBtn = form.querySelector<HTMLButtonElement>(".form__submit");
    const btnText = form.querySelector<HTMLElement>(".form__submit-text");
    const accessKey = (form.querySelector<HTMLInputElement>('input[name="access_key"]')?.value || "").trim();

    // якщо ключ ще не підставлений — не робимо реальний запит
    if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      status.textContent = t("form.status.notconnected");
      status.classList.add("is-err");
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    const originalText = btnText?.textContent ?? t("form.submit");
    if (btnText) btnText.textContent = t("form.status.sending");

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const data = (await res.json()) as { success: boolean; message?: string };

      if (res.ok && data.success) {
        form.reset();
        status.textContent = t("form.status.ok");
        status.classList.add("is-ok");
      } else {
        throw new Error(data.message || "submit error");
      }
    } catch {
      status.textContent = t("form.status.fail");
      status.classList.add("is-err");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (btnText) btnText.textContent = originalText;
    }
  });
}
