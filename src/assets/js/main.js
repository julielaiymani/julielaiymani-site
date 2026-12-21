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
   Muted, play only while visible, never with reduced motion.
   The Pause/Play button lets anyone stop the movement (WCAG 2.2.2). */
function initVideos() {
  const blocks = document.querySelectorAll("[data-video]");
  if (!blocks.length) return;

  const play = (video) => {
    if (document.documentElement.classList.contains("videos-off")) return;
    video.play().catch(() => {}); // autoplay refused: the poster stays visible
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      const video = target.querySelector("video");
      if (target.dataset.paused === "true") return;
      if (isIntersecting) play(video);
      else video.pause();
    });
  }, { threshold: 0.25 });

  blocks.forEach((block) => {
    const video = block.querySelector("video");
    const button = block.querySelector(".video-toggle");
    video.preload = "metadata";

    if (reduceMotion.matches) {
      block.dataset.paused = "true"; // poster only; the visitor can still press Play
    }

    if (button) {
      const sync = () => {
        const paused = block.dataset.paused === "true";
        button.textContent = paused ? "Play" : "Pause";
        button.setAttribute("aria-pressed", String(paused));
        button.setAttribute("aria-label", `${paused ? "Play" : "Pause"} video`);
      };
      button.hidden = false;
      sync();
      button.addEventListener("click", (event) => {
        event.preventDefault();
        const paused = block.dataset.paused === "true";
        block.dataset.paused = String(!paused);
        if (paused) play(video);
        else video.pause();
        sync();
      });
    }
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

/* 6. Video comparison switch (local preview only) ---------------------------
   Lets you compare the site with and without videos. Not shown online. */
function initDevSwitch() {
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);
  if (!local || !document.querySelector("[data-video], .gallery__row--video, .card")) return;

  const root = document.documentElement;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "dev-switch";
  const sync = () => {
    const off = root.classList.contains("videos-off");
    button.textContent = off ? "Videos: off" : "Videos: on";
    button.setAttribute("aria-pressed", String(!off));
  };
  button.addEventListener("click", () => {
    const off = !root.classList.contains("videos-off");
    root.classList.toggle("videos-off", off);
    localStorage.setItem("videos", off ? "off" : "on");
    document.querySelectorAll("[data-video] video").forEach((v) => (off ? v.pause() : null));
    if (!off) initVideos();
    sync();
  });
  sync();
  document.body.append(button);
}

initReveal();
initVideos();
initScramble();
initIndexPreview();
initCounter();
initDevSwitch();
