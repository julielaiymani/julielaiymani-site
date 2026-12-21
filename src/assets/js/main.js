/**
 * Julie Laiymani — portfolio interactions
 * Small, dependency-free modules. Each one does nothing if its elements are absent.
 * Content never depends on this file: without JavaScript every image and text is visible.
 */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
// Motion is allowed unless the visitor asked to reduce it, or ?motion=off is on
const motionAllowed = () =>
  !reduceMotion.matches && !document.documentElement.classList.contains("motion-off");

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
   Always playing: muted, looping, with the browser's own autoplay (autoplay +
   muted + playsinline in the HTML). This script only pauses a video while it is
   off screen (saves battery, invisible) and restarts it when it comes back. */
function initVideos() {
  const blocks = document.querySelectorAll("[data-video]");
  if (!blocks.length) return;

  const play = (video) => {
    video.muted = true;                       // Safari needs the property, not only the attribute
    const attempt = video.play();
    if (attempt) attempt.catch(() => {});     // refused (e.g. Low Power Mode): the poster stays
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      const video = target.querySelector("video");
      if (isIntersecting) play(video);
      else video.pause();
    });
  }, { threshold: 0.1 });

  blocks.forEach((block) => observer.observe(block));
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

/* 4. Index (Home) ----------------------------------------------------------
   Hovering or focusing a project makes its row active (the row opens, see CSS)
   and shows its cover on the left. The row stays active until another one is
   hovered or focused, so leaving the list never makes it jump. The new cover is
   revealed over the previous one by a vertical mask whose direction follows the
   movement in the list: going down, it opens from the top; going up, from the
   bottom. ↑ / ↓ move between projects from the keyboard. */
function initIndexPreview() {
  const links = [...document.querySelectorAll("[data-preview-target]")];
  const items = [...document.querySelectorAll("[data-preview]")];
  if (!links.length) return;

  // Keyboard: arrow keys move through the list (Tab still works as usual)
  links.forEach((link, i) => {
    link.addEventListener("keydown", (event) => {
      const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      links[(i + step + links.length) % links.length].focus();
    });
  });

  const list = document.querySelector(".index__list");
  let current = null;
  let currentIndex = -1;
  let layer = 1;

  const show = (slug) => {
    if (slug === current) return;
    const index = links.findIndex((l) => l.dataset.previewTarget === slug);
    links.forEach((l, i) => l.parentElement.classList.toggle("is-active", i === index));
    list?.classList.toggle("has-active", index > -1);
    const next = items.find((item) => item.dataset.preview === slug);
    const previous = items.find((item) => item.dataset.preview === current);
    const goingDown = index > currentIndex;

    items.forEach((item) => item.classList.remove("is-prev"));
    if (previous && next) previous.classList.replace("is-active", "is-prev");
    else if (previous) previous.classList.remove("is-active");

    if (next) {
      next.style.zIndex = String(++layer);
      next.classList.add("is-active");
      if (motionAllowed() && previous) {
        const from = goingDown ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)";
        const easing = "cubic-bezier(0.2, 0, 0, 1)";
        next.animate([{ clipPath: from }, { clipPath: "inset(0 0 0 0)" }], { duration: 340, easing });
        next.querySelector("img")?.animate(
          [{ transform: "scale(1.04)" }, { transform: "scale(1)" }],
          { duration: 900, easing }
        );
      }
    }
    current = slug;
    currentIndex = index;
  };

  links.forEach((link) => {
    link.addEventListener("pointerenter", () => show(link.dataset.previewTarget));
    link.addEventListener("focus", () => show(link.dataset.previewTarget));
  });

  if (list) reserveListHeight(list);
}

/* The Index list is centred on screen. An open row is taller than a closed one,
   so without help the whole list would shift by half that difference on hover.
   This measures the list with each row open in turn (transitions off, nothing
   painted) and keeps the tallest height as its minimum: the centred block then
   has the same height whatever row is open. Measured again on resize, once the
   fonts are loaded and when the Index view comes back. */
function reserveListHeight(list) {
  const rows = [...list.children];
  const measure = () => {
    if (!list.offsetParent) return;                 // hidden (Gallery view)
    const active = rows.find((row) => row.classList.contains("is-active"));
    list.classList.add("is-measuring");
    list.style.minHeight = "";
    let tallest = list.offsetHeight;
    rows.forEach((row) => {
      rows.forEach((r) => r.classList.toggle("is-active", r === row));
      tallest = Math.max(tallest, list.offsetHeight);
    });
    rows.forEach((r) => r.classList.toggle("is-active", r === active));
    list.style.minHeight = `${Math.ceil(tallest)}px`;
    list.offsetHeight;                              // apply before transitions return
    list.classList.remove("is-measuring");
  };
  let timer;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(measure, 150);
  });
  document.fonts?.ready.then(measure);
  document.addEventListener("homeviewchange", measure);
  measure();
}



/* 5. Custom cursor (mouse only) -------------------------------------------------
   Two outlined circles that follow the pointer; the halo opens over links and buttons.
   The page keeps the native cursor until the first mouse move. */
function initCursor() {
  if (!finePointer.matches) return;
  const cursor = document.createElement("div");
  cursor.className = "cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = '<span class="cursor__halo"></span><span class="cursor__core"></span>';
  document.body.append(cursor);

  const interactive = "a, button, [role='button'], label, summary";
  let ready = false;

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    if (!ready) {
      document.documentElement.classList.add("has-cursor");
      ready = true;
    }
    cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    cursor.classList.add("is-visible");
    cursor.classList.toggle("is-link", Boolean(event.target.closest?.(interactive)));
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
  window.addEventListener("pointerdown", () => cursor.classList.add("is-down"));
  window.addEventListener("pointerup", () => cursor.classList.remove("is-down"));
}

/* 6. Home view switch: Index (default) / Gallery ------------------------------
   The choice is kept for the rest of the visit, so "back" from a project
   returns to the same view. Without JavaScript both views are shown. */
function initViewToggle() {
  const toggle = document.querySelector("[data-view-toggle]");
  if (!toggle) return;
  const root = document.documentElement;
  const buttons = toggle.querySelectorAll("[data-view]");

  const apply = (view) => {
    root.classList.toggle("view-gallery", view === "gallery");
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
    try { sessionStorage.setItem("homeView", view); } catch (e) {}
    document.dispatchEvent(new Event("homeviewchange"));
  };

  buttons.forEach((b) => b.addEventListener("click", () => {
    apply(b.dataset.view);
    document.getElementById("scroller")?.scrollTo({ top: 0 });
  }));
  apply(root.classList.contains("view-gallery") ? "gallery" : "index");
  toggle.hidden = false;
}

/* 7. Phone menu -----------------------------------------------------------------
   The menu button opens a full-screen menu under the fixed header. Escape or the
   same button closes it; focus goes to the first link, then back to the button. */
function initMenu() {
  const button = document.querySelector("[data-menu-button]");
  const menu = document.querySelector("[data-menu]");
  if (!button || !menu) return;
  const label = button.querySelector("[data-menu-label]");
  const root = document.documentElement;

  const setOpen = (open) => {
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Close menu" : "Open menu";
    root.classList.toggle("menu-open", open);
    document.querySelectorAll("main, .site-footer").forEach((el) => (el.inert = open));
    if (open) menu.querySelector("a")?.focus();
  };

  button.hidden = false;
  button.addEventListener("click", () => setOpen(menu.hidden));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      setOpen(false);
      button.focus();
    }
  });
  // Back to a wider screen: close it
  window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => e.matches && setOpen(false));
}

/* 8. About overlay ---------------------------------------------------------------
   About opens over the current page with a fade (CSS, section 16), and the
   address becomes /about/: Back, Escape, the Close button or Projects (on the
   Index / Gallery) close it and the page underneath is exactly as it was
   (same view). The page underneath keeps scrolling while About stays still,
   and keeps that new position on close. Opening the link in a new tab still works. */
function initAboutOverlay() {
  const overlay = document.querySelector("[data-about-overlay]");
  if (!overlay) return;
  const root = document.documentElement;
  const closeButton = overlay.querySelector("[data-about-close]");
  const aboutLinks = [...document.querySelectorAll('a[href="/about/"]')].filter((a) => !overlay.contains(a));
  const navLinks = [...document.querySelectorAll(".site-nav a")];
  const scroller = document.getElementById("scroller");
  const background = [...document.querySelectorAll("#scroller > main, #scroller > .site-footer")];
  const isHome = location.pathname === "/";
  const pageTitle = document.title;
  const activeBefore = navLinks.map((a) => [a, a.classList.contains("is-active"), a.getAttribute("aria-current")]);
  let lastFocus = null;

  const isOpen = () => root.classList.contains("about-open");
  // The projects underneath keep scrolling: the wheel (and a swipe, when About
  // has nothing to scroll itself) is passed on to the scrolling area, which is
  // inert otherwise (no clicks, no focus). Its position stays as reached.
  const overlayScrolls = () => overlay.scrollHeight > overlay.clientHeight + 1;
  const scrollUnder = (dy) => scroller?.scrollBy({ top: dy, behavior: "instant" });
  document.addEventListener("wheel", (event) => {
    if (!isOpen()) return;
    if (overlay.contains(event.target) && overlayScrolls()) return;   // About scrolls first (small screens)
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    scrollUnder(event.deltaY * unit);
  }, { passive: true });
  let touchY = null;
  overlay.addEventListener("touchstart", (event) => { touchY = event.touches[0].clientY; }, { passive: true });
  overlay.addEventListener("touchmove", (event) => {
    if (!isOpen() || overlayScrolls() || touchY === null) return;
    const y = event.touches[0].clientY;
    scrollUnder(touchY - y);
    touchY = y;
  }, { passive: true });

  const setNav = (open) => {
    activeBefore.forEach(([a, wasActive, current]) => {
      const about = a.getAttribute("href") === "/about/";
      const active = open ? about : wasActive;
      a.classList.toggle("is-active", active);
      if (open) about ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
      else current ? a.setAttribute("aria-current", current) : a.removeAttribute("aria-current");
    });
  };

  const show = () => {
    if (isOpen()) return;
    lastFocus = document.activeElement;
    // Starts under the header, whatever its real height (two rows on phones)
    const header = document.querySelector(".site-header");
    if (header) overlay.style.setProperty("--overlay-top", `${header.offsetHeight}px`);
    root.classList.add("about-open");
    overlay.inert = false;
    background.forEach((el) => (el.inert = true));
    setNav(true);
    document.title = overlay.dataset.aboutTitle;
    closeButton.focus({ preventScroll: true });
  };

  const hide = () => {
    if (!isOpen()) return;
    root.classList.remove("about-open");
    overlay.inert = true;
    background.forEach((el) => (el.inert = false));
    setNav(false);
    document.title = pageTitle;
    lastFocus?.focus?.({ preventScroll: true });
  };

  // Close through the history when the overlay added an entry, so Back and
  // Close always agree; otherwise just close.
  const close = () => (history.state?.aboutOverlay ? history.back() : hide());

  aboutLinks.forEach((link) =>
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      // Phone menu open: close it first
      const menuButton = document.querySelector('[data-menu-button][aria-expanded="true"]');
      menuButton?.click();
      if (isOpen()) return;
      history.pushState({ aboutOverlay: true }, "", "/about/");
      show();
    })
  );

  closeButton.addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) close();
  });
  // On the Index / Gallery, Projects (and the name) simply close About
  if (isHome) {
    document.querySelectorAll('.site-header a[href="/"], .mobile-menu a[href="/"]').forEach((link) =>
      link.addEventListener("click", (event) => {
        if (!isOpen()) return;
        event.preventDefault();
        close();
      })
    );
  }
  // Index / Gallery switch: closes About and shows the chosen view
  document.querySelectorAll("[data-view-toggle] [data-view]").forEach((button) =>
    button.addEventListener("click", () => isOpen() && close())
  );
  window.addEventListener("popstate", (event) => {
    if (event.state?.aboutOverlay) show();
    else hide();
  });
  // Page restored from the back/forward cache with About open
  if (history.state?.aboutOverlay) show();
}

initReveal();
initVideos();
initScramble();
initIndexPreview();
initCursor();
initViewToggle();
initMenu();
initAboutOverlay();
