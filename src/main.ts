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

function init(): void {
  initI18n();
  initNav();
  initForm();
  initAnimations();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
