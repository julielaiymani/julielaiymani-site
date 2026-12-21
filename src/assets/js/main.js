/**
 * Julie Laiymani — portfolio interactions
 * Small, dependency-free modules. Each one does nothing if its elements are absent.
 * Content never depends on this file: without JavaScript every image and text is visible.
 */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

/* 1. Reveal on scroll ------------------------------------------------------
   Adds .is-in once, when an element enters the screen (CSS does the motion). */
function initReveal() {
  const items = document.querySelectorAll("[data-reveal], [data-reveal-text]");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );
  items.forEach((el) => observer.observe(el));
}

/* 2. Videos -----------------------------------------------------------------
   Muted and looping: they play whenever they are on screen and pause off screen
   (saves battery, invisible to the visitor). If the visitor's system asks to
   reduce motion, they stay on their poster image. */
function initVideos() {
  const blocks = document.querySelectorAll("[data-video]");
  if (!blocks.length || reduceMotion.matches) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      const video = target.querySelector("video");
      if (isIntersecting) video.play().catch(() => {}); // autoplay refused: poster stays
      else video.pause();
    });
  }, { threshold: 0.1 });

  blocks.forEach((block) => {
    block.querySelector("video").preload = "metadata";
    observer.observe(block);
  });
}

/* 3. Text scramble on short labels ------------------------------------------
   Characters shuffle, then resolve from left to right (mono font: no width jump).
   The real label is kept in aria-label so screen readers never hear the noise. */
function initScramble() {
  if (reduceMotion.matches || !finePointer.matches) return;
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-·";
  const duration = 360;

  document.querySelectorAll("[data-scramble]").forEach((el) => {
    const label = el.textContent.trim();
    el.setAttribute("aria-label", label);
    let frame = 0;

    el.addEventListener("pointerenter", () => {
      cancelAnimationFrame(frame);
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const settled = Math.floor(progress * label.length);
        el.textContent = [...label]
          .map((char, i) =>
            i < settled || char === " " ? char : glyphs[(Math.random() * glyphs.length) | 0]
          )
          .join("");
        if (progress < 1) frame = requestAnimationFrame(tick);
        else el.textContent = label;
      };
      frame = requestAnimationFrame(tick);
    });
  });
}

/* 4. Index preview (Home, prototype C) --------------------------------------
   Hovering or focusing a project in the index shows its cover. */
function initIndexPreview() {
  const links = document.querySelectorAll("[data-preview-target]");
  const items = document.querySelectorAll("[data-preview]");
  if (!links.length || !items.length) return;

  const show = (slug) =>
    items.forEach((item) => item.classList.toggle("is-active", item.dataset.preview === slug));

  links.forEach((link) => {
    link.addEventListener("pointerenter", () => show(link.dataset.previewTarget));
    link.addEventListener("focus", () => show(link.dataset.previewTarget));
  });
  document.querySelector(".index__list")?.addEventListener("pointerleave", () => show(null));
}

/* 5. Gallery counter (project pages) ----------------------------------------
   Shows "03 / 09" while the gallery is on screen. */
function initCounter() {
  const counter = document.querySelector("[data-counter]");
  const items = [...document.querySelectorAll("[data-count]")];
  if (!counter || !items.length) return;

  const current = counter.querySelector("[data-counter-current]");
  counter.querySelector("[data-counter-total]").textContent = String(items.length).padStart(2, "0");

  const visible = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
    });
    if (visible.size) {
      const index = Math.min(...[...visible].map((el) => items.indexOf(el)));
      current.textContent = String(index + 1).padStart(2, "0");
    }
    counter.classList.toggle("is-visible", visible.size > 0);
  }, { rootMargin: "-45% 0px -45% 0px" }); // the item crossing the middle of the screen

  items.forEach((el) => observer.observe(el));
}


initReveal();
initVideos();
initScramble();
initIndexPreview();
initCounter();
