/* =========================================================
   Форма заявки — валідація, антибот-захист і відправка на Web3Forms.
   Бекенду немає (GitHub Pages), тому POST іде на сторонній ендпоінт.

   Захист від ботів/флуду (клієнтський рівень):
   1) honeypot-поле `botcheck` — приховане CSS за межі екрана (НЕ display:none),
      Web3Forms відхиляє заявку на своєму боці, якщо воно заповнене;
   2) мінімальний час заповнення — надто швидка відправка = бот, тихо ігноруємо;
   3) rate-limit — після успішної заявки кнопка блокується на 45 с
      (зберігається в localStorage, тож не обходиться перезавантаженням).
   ========================================================= */

import { t } from "./i18n";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/** Ліміти довжини (дублюють maxlength у HTML — на випадок обходу атрибута). */
const MAX_LEN: Record<string, number> = {
  name: 80,
  phone: 25,
  email: 120,
  message: 2000,
};

/** Швидше за це людина форму не заповнить — отже, бот. */
const MIN_FILL_MS = 3000;
/** Пауза між заявками. */
const COOLDOWN_MS = 45_000;
const COOLDOWN_KEY = "logisto-last-submit";

type FieldError = { key: string; params?: Record<string, string | number> };
type Validator = (value: string) => FieldError | null;

/** Підставляє {n}/{s} у переклад. */
function tf(key: string, params?: Record<string, string | number>): string {
  let out = t(key);
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      out = out.replace(`{${k}}`, String(v));
    }
  }
  return out;
}

const validators: Record<string, Validator> = {
  name: (v) => {
    const s = v.trim();
    if (s.length < 2) return { key: "form.err.name" };
    if (s.length > MAX_LEN.name) return { key: "form.err.toolong", params: { n: MAX_LEN.name } };
    return null;
  },
  phone: (v) => {
    if (v.length > MAX_LEN.phone) return { key: "form.err.toolong", params: { n: MAX_LEN.phone } };
    const cleaned = v.replace(/[\s()-]/g, "");
    return /^\+?\d{9,15}$/.test(cleaned) ? null : { key: "form.err.phone" };
  },
  email: (v) => {
    const s = v.trim();
    if (s === "") return null; // опційне поле
    if (s.length > MAX_LEN.email) return { key: "form.err.toolong", params: { n: MAX_LEN.email } };
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? null : { key: "form.err.email" };
  },
  message: (v) => {
    const s = v.trim();
    if (s.length < 5) return { key: "form.err.message" };
    if (s.length > MAX_LEN.message)
      return { key: "form.err.toolong", params: { n: MAX_LEN.message } };
    return null;
  },
};

function setFieldError(input: HTMLElement, message: string | null): void {
  const field = input.closest(".field");
  if (!field) return;
  const errorEl = field.querySelector<HTMLElement>("[data-error]");
  field.classList.toggle("is-invalid", Boolean(message));
  // textContent (не innerHTML) — введений текст ніколи не інтерпретується як HTML
  if (errorEl) errorEl.textContent = message ?? "";
}

function validateField(input: HTMLInputElement | HTMLTextAreaElement): boolean {
  const validator = validators[input.name];
  if (!validator) return true;
  const err = validator(input.value);
  setFieldError(input, err ? tf(err.key, err.params) : null);
  return !err;
}

export function initForm(): void {
  const form = document.getElementById("leadForm") as HTMLFormElement | null;
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  const submitBtn = form.querySelector<HTMLButtonElement>(".form__submit");
  const btnText = form.querySelector<HTMLElement>(".form__submit-text");
  const defaultBtnText = () => t("form.submit");

  // час завантаження форми — база для перевірки «надто швидкої» відправки
  const formReadyAt = Date.now();
  let cooldownTimer: number | undefined;

  /** Блокує кнопку з відліком до вказаного моменту. */
  function startCooldown(until: number): void {
    if (!submitBtn) return;
    window.clearInterval(cooldownTimer);
    const tick = () => {
      const left = Math.ceil((until - Date.now()) / 1000);
      if (left <= 0) {
        window.clearInterval(cooldownTimer);
        submitBtn!.disabled = false;
        if (btnText) btnText.textContent = defaultBtnText();
        return;
      }
      submitBtn!.disabled = true;
      if (btnText) btnText.textContent = tf("form.submit.wait", { s: left });
    };
    tick();
    cooldownTimer = window.setInterval(tick, 1000);
  }

  /** Скільки ще лишилось паузи (0 — можна відправляти). */
  function cooldownLeft(): number {
    const last = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
    if (!last) return 0;
    return Math.max(0, last + COOLDOWN_MS - Date.now());
  }

  // якщо користувач перезавантажив сторінку під час паузи — відновлюємо її
  const leftOnLoad = cooldownLeft();
  if (leftOnLoad > 0) startCooldown(Date.now() + leftOnLoad);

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

    // 1) Антибот: форму «заповнили» надто швидко — тихо ігноруємо
    if (Date.now() - formReadyAt < MIN_FILL_MS) return;

    // 2) Rate-limit: ще триває пауза після попередньої заявки
    const left = cooldownLeft();
    if (left > 0) {
      status.textContent = tf("form.status.cooldown", { s: Math.ceil(left / 1000) });
      status.classList.add("is-err");
      startCooldown(Date.now() + left);
      return;
    }

    const allValid = fields.map((f) => validateField(f)).every(Boolean);
    if (!allValid) {
      status.textContent = t("form.status.check");
      status.classList.add("is-err");
      form
        .querySelector<HTMLElement>(".field.is-invalid input, .field.is-invalid textarea")
        ?.focus();
      return;
    }

    // стан «Надсилаємо…»
    if (submitBtn) submitBtn.disabled = true;
    if (btnText) btnText.textContent = t("form.status.sending");

    // JSON-тіло: access_key + усі поля форми (включно з honeypot botcheck,
    // якщо його заповнив бот — Web3Forms відхилить заявку)
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { success: boolean; message?: string };

      if (res.ok && data.success) {
        form.reset();
        status.textContent = t("form.status.ok");
        status.classList.add("is-ok");
        // запускаємо паузу лише після реально надісланої заявки
        localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
        startCooldown(Date.now() + COOLDOWN_MS);
        return;
      }
      throw new Error(data.message || "submit error");
    } catch {
      status.textContent = t("form.status.fail");
      status.classList.add("is-err");
      // помилка — заявка не пішла, даємо повторити одразу
      if (submitBtn) submitBtn.disabled = false;
      if (btnText) btnText.textContent = defaultBtnText();
    }
  });
}
