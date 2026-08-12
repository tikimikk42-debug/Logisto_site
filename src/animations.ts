/* =========================================================
   Уся логіка анімацій сайту — на бібліотеці motion (motion.dev).
   Три ключові анімації:
     1) scroll-reveal секцій (inView + animate, одноразово);
     2) каскадна (stagger) поява карток «Послуги» / «Переваги»;
     3) header, що ховається при скролі вниз і повертається вгору.
   Плюс супутні: вхідна анімація hero, лічильники, «малювання»
   маршруту, поява областей, прогрес-лінія кроків.

   Graceful degradation: контент видимий і без JS (CSS [data-reveal]
   розкривається через <noscript>), а якщо JS впав — revealAllFallback().
   ========================================================= */
import { animate, inView, scroll, stagger } from "motion";

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobile = window.matchMedia("(max-width: 760px)").matches;

/** inView, що спрацьовує рівно один раз (не повторюється при скролі туди-сюди). */
function inViewOnce(target: Element, onEnter: () => void, amount = 0.2): void {
  let stop: () => void = () => {};
  stop = inView(
    target,
    () => {
      onEnter();
      stop(); // припиняємо стежити — анімація одноразова
    },
    { amount }
  );
}

/** Показати елементи без анімації (reduced-motion / аварійний fallback). */
function show(els: HTMLElement[]): void {
  els.forEach((el) => {
    el.style.opacity = "1";
    el.style.transform = "none";
  });
}

/* ---------------------------------------------------------
   3) HEADER hide-on-scroll
   --------------------------------------------------------- */
function initHeader(): void {
  const header = document.getElementById("siteHeader");
  const nav = document.getElementById("primaryNav");
  if (!header) return;

  let lastY = window.scrollY;
  let hidden = false;
  const HIDE_AFTER = 80; // ховати лише коли відскролили нижче порогу

  const setHidden = (next: boolean) => {
    if (next === hidden) return;
    hidden = next;
    const to = next ? "translateY(-100%)" : "translateY(0%)";
    if (prefersReduced) {
      header.style.transform = to;
    } else {
      animate(header, { transform: to }, { duration: 0.4, ease: "easeOut" });
    }
  };

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 20);

    const navOpen = nav?.classList.contains("is-open");
    const goingDown = y > lastY;

    if (navOpen || y <= HIDE_AFTER) {
      setHidden(false); // угорі сторінки / при відкритому меню — завжди видно
    } else if (goingDown && y - lastY > 4) {
      setHidden(true); // скрол вниз → сховати
    } else if (!goingDown && lastY - y > 4) {
      setHidden(false); // скрол вгору → показати
    }
    lastY = y;
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------------------------------------------------------
   HERO — scroll-expand відео.
   Прямокутник з відео розростається на весь екран, а половинки
   заголовка «ЛОГ | ІСТО» роз'їжджаються в сторони й зникають.
   Прив'язано напряму до прогресу скролу (scrub) через motion.scroll().
   На мобільних — спрощено: без розгортання, просто fade-in.
   --------------------------------------------------------- */
function initHeroVideo(): void {
  const hero = document.getElementById("hero");
  const frame = document.querySelector<HTMLElement>(".hero__frame");
  const leftWord = document.querySelector<HTMLElement>(".hero__word--left");
  const rightWord = document.querySelector<HTMLElement>(".hero__word--right");
  const content = document.querySelector<HTMLElement>(".hero__frame-content");
  const video = document.querySelector<HTMLVideoElement>(".hero__video");
  const underline = document.querySelector<HTMLElement>(".hero__underline");
  if (!hero || !frame) return;

  // reduced-motion: не програємо відео (показуємо постер-кадр),
  // підкреслення лишається на всю ширину через CSS
  if (prefersReduced) {
    video?.pause?.();
    return;
  }

  // деякі мобільні браузери потребують явного play()
  video?.play?.().catch(() => {});

  // лінія-підкреслення «заповнюється» зліва направо
  if (underline) {
    animate(
      underline,
      { width: ["0%", "100%"] },
      { duration: 0.7, ease: "easeOut", delay: 0.25 }
    );
  }

  // Мобільна версія — без скрол-експанду, просто fade-in
  if (isMobile) {
    animate(
      ".hero__stage",
      { opacity: [0, 1], y: [24, 0] },
      { duration: 0.8, ease: "easeOut" }
    );
    return;
  }

  const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const apply = (progress: number): void => {
    // повне розгортання трохи раніше за кінець секції (є мить fullscreen)
    const e = clamp(progress / 0.85);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const startW = Math.min(vw * 0.4, 460);
    const startH = vh * 0.38;

    frame.style.setProperty("--frame-w", `${lerp(startW, vw, e)}px`);
    frame.style.setProperty("--frame-h", `${lerp(startH, vh, e)}px`);
    frame.style.setProperty("--frame-r", `${lerp(16, 0, e)}px`);

    // «ЛОГІСТО» над відео: половинки сходяться в центрі (split=0) і
    // роз'їжджаються в сторони, згасаючи до 55% прогресу
    const wordFade = 1 - clamp(e / 0.55);
    const split = e * vw * 0.6;
    if (leftWord) {
      leftWord.style.opacity = String(wordFade);
      leftWord.style.transform = `translateX(${-split}px)`;
    }
    if (rightWord) {
      rightWord.style.opacity = String(wordFade);
      rightWord.style.transform = `translateX(${split}px)`;
    }
    // підкреслення згасає разом зі словом
    if (underline) underline.style.opacity = String(wordFade);
    // текст+CTA проявляється в кінці, коли відео майже на весь екран
    if (content) content.style.opacity = String(clamp((e - 0.72) / 0.28));
  };

  apply(0);
  scroll(apply, { target: hero, offset: ["start start", "end end"] });
}

/* ---------------------------------------------------------
   1) SCROLL-REVEAL для секцій (крім hero та карток зі stagger)
   --------------------------------------------------------- */
function initReveals(): void {
  const items = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]")
  ).filter(
    (el) => !el.closest(".hero") && !el.matches(".service, .adv-card")
  );

  if (prefersReduced) {
    show(items);
    return;
  }

  items.forEach((el) => {
    inViewOnce(
      el,
      () => {
        animate(
          el,
          { opacity: [0, 1], y: [40, 0] },
          { duration: 0.6, ease: "easeOut" }
        );
      },
      0.15
    );
  });
}

/* ---------------------------------------------------------
   2) STAGGER — картки «Послуги» та «Переваги» по черзі
   --------------------------------------------------------- */
function initStagger(): void {
  const groups = [".services__list", ".advantages__grid"];

  groups.forEach((sel) => {
    const container = document.querySelector<HTMLElement>(sel);
    if (!container) return;
    const items = Array.from(container.children) as HTMLElement[];
    if (!items.length) return;

    if (prefersReduced) {
      show(items);
      return;
    }

    inViewOnce(
      container,
      () => {
        animate(
          items,
          { opacity: [0, 1], y: [30, 0] },
          { duration: 0.6, ease: "easeOut", delay: stagger(0.1) }
        );
      },
      0.2
    );
  });
}

/* ---------------------------------------------------------
   ЛІЧИЛЬНИКИ (stats) — накручування чисел
   --------------------------------------------------------- */
function initCounters(): void {
  const nums = Array.from(
    document.querySelectorAll<HTMLElement>(".stat__num[data-count]")
  );
  nums.forEach((el) => {
    const target = Number(el.dataset.count || "0");
    const suffix = el.dataset.suffix || "";
    if (prefersReduced) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    inViewOnce(
      el,
      () => {
        animate(0, target, {
          duration: 1.6,
          ease: "easeOut",
          onUpdate: (v) => {
            el.textContent = `${Math.round(v)}${suffix}`;
          },
        });
      },
      0.6
    );
  });
}

/* ---------------------------------------------------------
   ГЕОГРАФІЯ — «малювання» маршруту + поява областей
   --------------------------------------------------------- */
function initGeo(): void {
  // стилізований «маршрут»: лінія «домальовується» за прогресом скролу секції,
  // + крапки-«зупинки» уздовж лінії, що проявляються в міру малювання
  const svg = document.querySelector<SVGSVGElement>(".geo__route");
  const path = document.querySelector<SVGPathElement>(".geo__route-path");
  const geo = document.getElementById("geo");
  if (svg && path && geo) {
    const len = path.getTotalLength();
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = String(len);

    // крапки-«зупинки» уздовж лінії
    const NS = "http://www.w3.org/2000/svg";
    const fracs = [0.05, 0.3, 0.54, 0.78, 0.97];
    const dots = fracs.map((f, i) => {
      const pt = path.getPointAtLength(len * f);
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", String(pt.x));
      c.setAttribute("cy", String(pt.y));
      c.setAttribute("r", i % 2 === 0 ? "5" : "3.5");
      c.setAttribute("class", "geo__stop");
      c.style.opacity = "0";
      c.style.animationDelay = `${i * 0.4}s`;
      svg.appendChild(c);
      return { el: c, frac: f };
    });

    if (prefersReduced) {
      path.style.strokeDashoffset = "0";
      dots.forEach((d) => (d.el.style.opacity = "1"));
    } else {
      // «малювання» лінії, прив'язане до прогресу скролу секції (scrub)
      scroll(
        (progress: number) => {
          path.style.strokeDashoffset = String(len * (1 - progress));
          dots.forEach((d) => (d.el.style.opacity = progress >= d.frac ? "1" : "0"));
        },
        { target: geo, offset: ["start end", "end start"] }
      );
    }
  }

  const regions = document.querySelector<HTMLElement>(".geo__regions");
  if (!regions) return;
  const lis = Array.from(regions.children) as HTMLElement[];
  if (!lis.length) return;
  if (prefersReduced) {
    show(lis);
    return;
  }
  lis.forEach((li) => (li.style.opacity = "0"));
  inViewOnce(
    regions,
    () => {
      animate(
        lis,
        { opacity: [0, 1], x: [-18, 0] },
        { duration: 0.5, ease: "easeOut", delay: stagger(0.08) }
      );
    },
    0.2
  );
}

/* ---------------------------------------------------------
   «ЯК МИ ПРАЦЮЄМО» — заповнення прогрес-лінії
   --------------------------------------------------------- */
function initProcess(): void {
  const progress = document.getElementById("processProgress");
  const track = document.querySelector<HTMLElement>(".process__track");
  if (!progress) return;
  if (!track || prefersReduced || isMobile) {
    progress.style.width = "100%";
    return;
  }
  inViewOnce(
    track,
    () => {
      animate(progress, { width: ["0%", "100%"] }, { duration: 1.1, ease: "easeInOut" });
    },
    0.3
  );
}

/** Аварійний показ усього контенту, якщо анімації не спрацювали. */
function revealAllFallback(): void {
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    if (getComputedStyle(el).opacity === "0") {
      el.style.opacity = "1";
      el.style.transform = "none";
    }
  });
  document
    .querySelectorAll<HTMLElement>(".geo__regions li, .geo__stop")
    .forEach((el) => (el.style.opacity = "1"));
  const routePath = document.querySelector<SVGPathElement>(".geo__route-path");
  if (routePath) routePath.style.strokeDashoffset = "0";
}

/** Єдина точка входу для всієї анімаційної логіки. */
export function initAnimations(): void {
  try {
    initHeader();
    initHeroVideo();
    initReveals();
    initStagger();
    initCounters();
    initGeo();
    initProcess();
  } catch (err) {
    console.error("Помилка ініціалізації анімацій:", err);
    revealAllFallback();
  }
}
