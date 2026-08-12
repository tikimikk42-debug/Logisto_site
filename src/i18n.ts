/* =========================================================
   i18n — двомовність UA / EN (клієнтський перемикач).
   Тексти зберігаються тут; елементи в HTML позначені
   data-i18n / data-i18n-html / data-i18n-ph.
   ========================================================= */

export type Lang = "uk" | "en";

const STORAGE_KEY = "logisto-lang";

type Entry = { uk: string; en: string };

export const translations: Record<string, Entry> = {
  // ---- <head> ----
  "meta.title": {
    uk: "Логісто — експедирування вантажів по Україні",
    en: "Logisto — freight forwarding across Ukraine",
  },
  "meta.desc": {
    uk: "Логісто — експедиторська компанія: підбір надійного перевізника, супровід вантажу на кожному етапі, оперативний зв'язок і прозорі умови. Працюємо по східній та центральній Україні.",
    en: "Logisto is a freight forwarding company: reliable carrier sourcing, cargo supervision at every stage, prompt communication and transparent terms. We operate across eastern and central Ukraine.",
  },

  // ---- brand / aria (alt-тексти, aria-мітки) ----
  "brand.name": { uk: "Логісто", en: "Logisto" },
  "brand.home": { uk: "Логісто — на головну", en: "Logisto — home" },
  // логотип із підписом відповідною мовою
  "brand.logoSrc": {
    uk: "./logisto-logo-white-uk.svg",
    en: "./logisto-logo-white.svg",
  },
  "aria.menu": { uk: "Меню", en: "Menu" },
  "aria.scroll": { uk: "Прокрутити нижче", en: "Scroll down" },
  "aria.close": { uk: "Закрити", en: "Close" },

  // ---- nav / header ----
  "nav.about": { uk: "Про нас", en: "About" },
  "nav.services": { uk: "Послуги", en: "Services" },
  "nav.advantages": { uk: "Переваги", en: "Advantages" },
  "nav.regions": { uk: "Регіони", en: "Regions" },
  "nav.contacts": { uk: "Контакти", en: "Contacts" },
  "cta.request": { uk: "Залишити заявку", en: "Request a quote" },

  // ---- hero ----
  "hero.wordLeft": { uk: "ЛОГ", en: "LOG" },
  "hero.wordRight": {
    uk: '<span class="hero__accent">І</span>СТО',
    en: '<span class="hero__accent">I</span>STO',
  },
  "hero.eyebrow": { uk: "Експедирування вантажів · Україна", en: "Freight forwarding · Ukraine" },
  "hero.subtitle": {
    uk: "Логісто — експедирування вантажів по Україні: швидко, надійно, без зайвих запитань.",
    en: "Logisto — freight forwarding across Ukraine: fast, reliable, no unnecessary questions.",
  },
  "hero.cta2": { uk: "Наші послуги", en: "Our services" },

  // ---- stats ----
  "stats.regions": { uk: "ключових областей", en: "key regions" },
  "stats.services": { uk: "напрямки послуг", en: "service areas" },
  "stats.control": { uk: "контроль завантажень", en: "loading control" },
  "stats.support": { uk: "на зв'язку", en: "in touch" },

  // ---- about ----
  "about.eyebrow": { uk: "Про Логісто", en: "About Logisto" },
  "about.title": {
    uk: 'Молода команда<br /><span class="accent-italic">з логістичним досвідом</span>',
    en: 'A young team<br /><span class="accent-italic">with logistics expertise</span>',
  },
  "about.p1": {
    uk: "Логісто — динамічна експедиторська компанія, що працює по східній та центральній Україні. Ми не тримаємо власний автопарк — наша сила в іншому: у швидкому підборі перевізника під конкретний вантаж і повному контролі рейсу від заявки до закриття документів.",
    en: "Logisto is a dynamic freight forwarding company operating across eastern and central Ukraine. We don't run our own fleet — our strength lies elsewhere: in quickly sourcing the right carrier for a specific load and fully controlling the trip from request to closing documents.",
  },
  "about.p2": {
    uk: "За кожним рішенням — практичний досвід у логістиці. Ми орієнтовані на швидкість прийняття рішень і персональний підхід до кожного клієнта: без шаблонів, без зайвої бюрократії, без «зателефонуйте пізніше».",
    en: 'Behind every decision is hands-on logistics experience. We focus on fast decision-making and a personal approach to each client: no templates, no red tape, no "call back later".',
  },

  // ---- services ----
  "services.eyebrow": { uk: "Що ми робимо", en: "What we do" },
  "services.title": { uk: "Послуги", en: "Services" },
  "service1.title": { uk: "Підбір і залучення перевізника", en: "Carrier sourcing & engagement" },
  "service1.desc": {
    uk: "Знаходимо надійного перевізника саме під ваш вантаж — тип, маршрут, строки.",
    en: "We find a reliable carrier tailored to your cargo — type, route, timeline.",
  },
  "service2.title": { uk: "Супровід вантажу на маршруті", en: "Cargo supervision en route" },
  "service2.desc": {
    uk: "Тримаємо вантаж під контролем на кожному етапі — від завантаження до вивантаження.",
    en: "We keep your cargo under control at every stage — from loading to unloading.",
  },
  "service3.title": { uk: "Контроль рейсу та зв'язок", en: "Trip control & communication" },
  "service3.desc": {
    uk: "Оперативний статус рейсу і прямий зв'язок — ви завжди знаєте, де ваш вантаж.",
    en: "Real-time trip status and direct contact — you always know where your cargo is.",
  },
  "service4.title": { uk: "Оформлення документів", en: "Document handling" },
  "service4.desc": {
    uk: "Беремо на себе супровідні документи, щоб рейс закривався без затримок.",
    en: "We take care of the accompanying documents so the trip closes without delays.",
  },

  // ---- advantages ----
  "adv.eyebrow": { uk: "Чому Логісто", en: "Why Logisto" },
  "adv.title": { uk: "Переваги співпраці", en: "Why work with us" },
  "adv1.title": { uk: "Швидка оплата перевізникам", en: "Fast payments to carriers" },
  "adv1.desc": {
    uk: "Перевізники охоче беруть наші рейси — бо ми платимо швидко і без затягувань.",
    en: "Carriers are eager to take our trips — because we pay fast, with no dragging out.",
  },
  "adv2.title": { uk: "Надійність і контроль", en: "Reliability & control" },
  "adv2.desc": {
    uk: "Контролюємо кожне завантаження — від документів до фактичного виїзду машини.",
    en: "We control every loading — from documents to the truck actually rolling out.",
  },
  "adv3.title": { uk: "Персональний менеджер", en: "Personal manager" },
  "adv3.desc": {
    uk: "З вами працює конкретна людина на зв'язку, а не безликий колл-центр.",
    en: "You work with a specific person, not a faceless call center.",
  },
  "adv4.title": { uk: "Прозорі умови", en: "Transparent terms" },
  "adv4.desc": {
    uk: "Домовленості зрозумілі з самого початку — без прихованих платежів і сюрпризів.",
    en: "Terms are clear from the very start — no hidden fees, no surprises.",
  },
  "adv5.title": { uk: "Гнучкість під вантаж", en: "Flexible to your cargo" },
  "adv5.desc": {
    uk: "Підбираємо рішення навіть під нестандартний або складний вантаж.",
    en: "We tailor a solution even for non-standard or complex loads.",
  },
  "adv6.title": { uk: "Оперативний старт", en: "Prompt start" },
  "adv6.desc": {
    uk: "Від заявки до підбору транспорту — без затримок, коли час вирішує все.",
    en: "From request to transport — without delays, when time is everything.",
  },

  // ---- geography ----
  "geo.eyebrow": { uk: "Географія", en: "Geography" },
  "geo.title": { uk: "Де ми працюємо", en: "Where we operate" },
  "geo.intro": {
    uk: "Працюємо по всій Україні, зосереджені у ключових областях:",
    en: "We operate across all of Ukraine, focused on key regions:",
  },
  "geo.r1": { uk: "Харківська", en: "Kharkiv" },
  "geo.r2": { uk: "Сумська", en: "Sumy" },
  "geo.r3": { uk: "Полтавська", en: "Poltava" },
  "geo.r4": { uk: "Київська", en: "Kyiv" },
  "geo.r5": { uk: "Чернігівська", en: "Chernihiv" },
  "geo.r6": { uk: "Дніпропетровська", en: "Dnipropetrovsk" },
  "geo.r7": { uk: "Черкаська", en: "Cherkasy" },
  "geo.r8": { uk: "Кіровоградська", en: "Kirovohrad" },
  "geo.r9": { uk: "Запорізька", en: "Zaporizhzhia" },
  "geo.note": {
    uk: "Маршрут виходить за межі базових областей? Підлаштуємось — напишіть нам.",
    en: "Route beyond these regions? We'll adapt — just get in touch.",
  },

  // ---- process ----
  "process.eyebrow": { uk: "Як ми працюємо", en: "How we work" },
  "process.title": { uk: "Чотири кроки", en: "Four steps" },
  "step1.title": { uk: "Заявка", en: "Request" },
  "step1.desc": {
    uk: "Ви залишаєте вантаж і маршрут — телефоном або через форму.",
    en: "You share the cargo and route — by phone or through the form.",
  },
  "step2.title": { uk: "Підбір перевізника", en: "Carrier sourcing" },
  "step2.desc": {
    uk: "Оперативно знаходимо перевірений транспорт під ваш рейс.",
    en: "We promptly find vetted transport for your trip.",
  },
  "step3.title": { uk: "Супровід рейсу", en: "Trip supervision" },
  "step3.desc": {
    uk: "Контролюємо завантаження, рух і вивантаження вантажу.",
    en: "We oversee loading, transit and unloading of the cargo.",
  },
  "step4.title": { uk: "Звіт і документи", en: "Report & documents" },
  "step4.desc": {
    uk: "Закриваємо рейс і оформлюємо всі супровідні документи.",
    en: "We close the trip and handle all accompanying documents.",
  },

  // ---- contact / form ----
  "contact.eyebrow": { uk: "Контакти", en: "Contacts" },
  "contact.title": { uk: "Залишити заявку", en: "Request a quote" },
  "contact.lead": {
    uk: "Опишіть вантаж і маршрут — ми оперативно підберемо транспорт і повернемось із рішенням.",
    en: "Describe your cargo and route — we'll promptly find transport and get back to you with a solution.",
  },
  "form.name": { uk: "Ім'я", en: "Name" },
  "form.phone": { uk: "Телефон", en: "Phone" },
  "form.email": { uk: "Email", en: "Email" },
  "form.optional": { uk: "(опційно)", en: "(optional)" },
  "form.message": { uk: "Опис вантажу / маршруту", en: "Cargo / route description" },
  "form.name.ph": { uk: "Як до вас звертатися", en: "How should we address you" },
  "form.message.ph": {
    uk: "Що, звідки, куди та приблизні строки",
    en: "What, from where, to where and approximate timing",
  },
  "form.submit": { uk: "Надіслати заявку", en: "Send request" },

  // ---- form messages (використовуються з form.ts) ----
  "form.err.name": {
    uk: "Вкажіть ім'я (мінімум 2 символи).",
    en: "Enter your name (at least 2 characters).",
  },
  "form.err.phone": { uk: "Вкажіть коректний номер телефону.", en: "Enter a valid phone number." },
  "form.err.email": { uk: "Некоректний email.", en: "Invalid email." },
  "form.err.message": {
    uk: "Коротко опишіть вантаж або маршрут.",
    en: "Briefly describe the cargo or route.",
  },
  "form.err.toolong": {
    uk: "Занадто довго — максимум {n} символів.",
    en: "Too long — maximum {n} characters.",
  },
  "form.status.check": { uk: "Перевірте виділені поля.", en: "Please check the highlighted fields." },
  "form.status.cooldown": {
    uk: "Зачекайте {s} с перед наступною заявкою.",
    en: "Please wait {s}s before sending another request.",
  },
  "form.submit.wait": { uk: "Зачекайте {s} с", en: "Wait {s}s" },
  "form.status.sending": { uk: "Надсилаємо…", en: "Sending…" },
  "form.status.ok": {
    uk: "Заявку надіслано, ми зв'яжемось найближчим часом.",
    en: "Your request has been sent — we'll be in touch soon.",
  },
  "form.status.fail": {
    uk: "Щось пішло не так, спробуйте пізніше або напишіть на office@logisto.in.ua.",
    en: "Something went wrong. Please try again later or email office@logisto.in.ua.",
  },

  // ---- footer ----
  "footer.copy": {
    uk: "© 2026 Логісто. Усі права захищено.",
    en: "© 2026 Logisto. All rights reserved.",
  },
  "footer.legal": {
    uk: "ТОВ «ЛОГІСТО»<br />Код ЄДРПОУ: 46294774<br />Україна, 36000, Полтавська обл., м. Полтава, вул. Котляревського, буд. 3",
    en: 'LLC "LOGISTO"<br />EDRPOU code: 46294774<br />Ukraine, 36000, Poltava region, Poltava, Kotliarevskoho St, 3',
  },

  // ---- privacy policy ----
  "privacy.eyebrow": { uk: "Конфіденційність", en: "Privacy" },
  "privacy.title": { uk: "Політика конфіденційності", en: "Privacy Policy" },
  "privacy.body": {
    uk:
      '<ul class="privacy__list">' +
      "<li><strong>Які дані ми збираємо.</strong> Форма заявки збирає ваше ім'я, телефон, email (за бажанням) та опис вантажу/маршруту.</li>" +
      "<li><strong>Навіщо.</strong> Щоб зв'язатися з вами й підібрати рішення під ваш запит.</li>" +
      "<li><strong>Передача даних.</strong> Ми не передаємо ваші дані третім особам, окрім сервісу відправки форми (Web3Forms) та перевізника, якого підбираємо в межах виконання вашої заявки.</li>" +
      "<li><strong>Аналітика.</strong> Сайт використовує Google Analytics для аналізу відвідуваності (анонімізовані дані та файли cookie).</li>" +
      '<li><strong>Контакт.</strong> Питання щодо ваших даних — <a href="mailto:office@logisto.in.ua">office@logisto.in.ua</a>.</li>' +
      "</ul>",
    en:
      '<ul class="privacy__list">' +
      "<li><strong>What we collect.</strong> The request form collects your name, phone, email (optional) and cargo/route description.</li>" +
      "<li><strong>Why.</strong> To contact you and find a solution for your request.</li>" +
      "<li><strong>Data sharing.</strong> We don't share your data with third parties, except the form delivery service (Web3Forms) and the carrier we select to fulfil your request.</li>" +
      "<li><strong>Analytics.</strong> The site uses Google Analytics to analyse traffic (anonymised data and cookies).</li>" +
      '<li><strong>Contact.</strong> Questions about your data — <a href="mailto:office@logisto.in.ua">office@logisto.in.ua</a>.</li>' +
      "</ul>",
  },
};

let lang: Lang = detectInitialLang();

function detectInitialLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "uk" || stored === "en") return stored;
  return "uk"; // за замовчуванням — українська
}

export function currentLang(): Lang {
  return lang;
}

/** Переклад за ключем для поточної мови. */
export function t(key: string): string {
  return translations[key]?.[lang] ?? key;
}

function applyTranslations(): void {
  document.documentElement.lang = lang;

  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n!;
    if (translations[key]) el.textContent = translations[key][lang];
  });

  document.querySelectorAll<HTMLElement>("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml!;
    if (translations[key]) el.innerHTML = translations[key][lang];
  });

  document
    .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[data-i18n-ph]")
    .forEach((el) => {
      const key = el.dataset.i18nPh!;
      if (translations[key]) el.placeholder = translations[key][lang];
    });

  // атрибути: alt (зображення) та aria-label
  document.querySelectorAll<HTMLElement>("[data-i18n-alt]").forEach((el) => {
    const key = el.dataset.i18nAlt!;
    if (translations[key]) el.setAttribute("alt", translations[key][lang]);
  });
  document.querySelectorAll<HTMLElement>("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria!;
    if (translations[key]) el.setAttribute("aria-label", translations[key][lang]);
  });
  // src (логотип із підписом потрібною мовою)
  document.querySelectorAll<HTMLImageElement>("[data-i18n-src]").forEach((el) => {
    const key = el.dataset.i18nSrc!;
    if (translations[key]) el.setAttribute("src", translations[key][lang]);
  });

  // <head>: title, description, Open Graph / Twitter, локаль
  document.title = t("meta.title");
  const setMeta = (sel: string, val: string) =>
    document.querySelector(sel)?.setAttribute("content", val);
  setMeta('meta[name="description"]', t("meta.desc"));
  setMeta('meta[property="og:title"]', t("meta.title"));
  setMeta('meta[property="og:description"]', t("meta.desc"));
  setMeta('meta[property="og:locale"]', lang === "en" ? "en_US" : "uk_UA");
  setMeta('meta[name="twitter:title"]', t("meta.title"));
  setMeta('meta[name="twitter:description"]', t("meta.desc"));

  // стан кнопок перемикача
  document.querySelectorAll<HTMLButtonElement>(".lang-switch__btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

export function setLang(next: Lang): void {
  lang = next;
  localStorage.setItem(STORAGE_KEY, next);
  applyTranslations();
}

export function initI18n(): void {
  document.querySelectorAll<HTMLButtonElement>(".lang-switch__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang as Lang;
      if (next && next !== lang) setLang(next);
    });
  });
  applyTranslations();
}
