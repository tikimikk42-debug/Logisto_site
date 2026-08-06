import "./style.css";
import { initForm } from "./form";
import { initI18n } from "./i18n";
import { initAnimations } from "./animations";

/* =========================================================
   МОБІЛЬНЕ МЕНЮ (взаємодія, не анімація — лишається тут)
   ========================================================= */
function initNav(): void {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("primaryNav");
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
}

/* =========================================================
   МОДАЛКА «Політика конфіденційності»
   ========================================================= */
function initPrivacyModal(): void {
  const dialog = document.getElementById("privacy") as HTMLDialogElement | null;
  if (!dialog || typeof dialog.showModal !== "function") return;

  const openLinks = document.querySelectorAll<HTMLAnchorElement>('a[href="#privacy"]');
  const closeBtn = document.getElementById("privacyClose");

  const open = () => {
    if (!dialog.open) dialog.showModal();
    if (location.hash !== "#privacy") {
      history.replaceState(null, "", "#privacy");
    }
  };
  const close = () => dialog.close();
  const openIfHash = () => {
    if (location.hash === "#privacy") open();
  };

  openLinks.forEach((link) =>
    link.addEventListener("click", (e) => {
      e.preventDefault();
      open();
    })
  );
  closeBtn?.addEventListener("click", close);

  // клік по затемненню (backdrop) — ціль події == сам dialog
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) close();
  });

  // після закриття (✕ / Esc / backdrop) прибираємо #privacy з URL
  dialog.addEventListener("close", () => {
    if (location.hash === "#privacy") {
      history.replaceState(null, "", location.pathname + location.search);
    }
  });

  // пряме посилання https://logisto.in.ua/#privacy — відкрити одразу
  // (перевіряємо і зараз, і на hashchange/load — на випадок, якщо хеш
  //  застосується вже після ініціалізації)
  openIfHash();
  window.addEventListener("hashchange", openIfHash);
  window.addEventListener("load", openIfHash);
}

function init(): void {
  initI18n();
  initNav();
  initForm();
  initPrivacyModal();
  initAnimations();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
