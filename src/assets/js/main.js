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

/* Before (23/12, 20h15), image by image fade:
(* 1b. Project gallery fade ------------------------------------------------
   Each image of a project's strip fades in once (opacity only, main.css),
   when it enters the visible area: the strip itself when it scrolls
   sideways (desktop), the page (#scroller) when it is stacked (phones).
   The images visible at load come in together (300 ms, .is-first), the
   next ones one by one (350 ms). Against blank frames in a fast scroll:
   the fade starts a little before the image reaches the edge (LEAD), and an
   image already well inside the view when it is first seen shows at once. *)
function initGalleryFade() {
  const strip = document.querySelector(".page-project .strip");
  if (!strip) return;
  const items = strip.querySelectorAll("[data-reveal]");
  const show = (el, how) => {
    if (how) el.classList.add(how);
    el.classList.add("is-shown");
  };
  // Reduce motion, ?motion=off or no observer: everything is simply there
  if (!motionAllowed() || !("IntersectionObserver" in window)) {
    items.forEach((el) => show(el, "is-instant"));
    return;
  }
  const arrived = document.documentElement.classList.contains("vt-arrival");
  const sideways = strip.scrollWidth > strip.clientWidth + 1;
  const LEAD = "80px";
  const root = sideways ? strip : document.getElementById("scroller");
  let first = true;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const el = entry.target;
      if (first) {
        if (entry.isIntersecting) {
          // Visible at load: together, 300 ms (already in place after a page transition)
          show(el, arrived ? "is-instant" : "is-first");
          observer.unobserve(el);
        } else if (arrived) {
          el.classList.add("is-pending");
        }
        return;
      }
      if (!entry.isIntersecting) return;
      // Seen late (fast scroll): already well inside, it shows at once
      show(el, entry.intersectionRatio > 0.5 ? "is-instant" : null);
      observer.unobserve(el);
    });
    first = false;
  }, {
    root: root || null,
    rootMargin: sideways ? `0px ${LEAD} 0px ${LEAD}` : `${LEAD} 0px ${LEAD} 0px`,
    threshold: [0, 0.5],
  });
  items.forEach((el) => observer.observe(el));
}

*/

/* 1b. Project gallery reveal (23/12, 20h20) -----------------------------
   Step 2 of a project page's arrival (main.css, 12b): once the texts have
   faded in (300 ms), the images already in view fade in one by one (450 ms,
   150 ms apart); the next ones fade in (450 ms) when they come into view:
   the strip itself when it scrolls sideways (desktop), the page (#scroller)
   when it is stacked (phones). Each image once. Images taken from the cache
   fade in all the same (the fade doesn't wait for "load").
   Against blank frames in a fast scroll: the fade starts a little before an
   image reaches the edge (LEAD), and one already well inside the view when
   it is first seen shows at once.
   Reduce motion: the images in view fade in with the texts (300 ms), the
   next ones are simply there. */
function initGalleryFade() {
  const strip = document.querySelector(".page-project .strip");
  if (!strip) return;
  const items = [...strip.querySelectorAll("[data-reveal]")];
  const show = (el, ...classes) => el.classList.add(...classes, "is-shown");
  if (document.documentElement.classList.contains("motion-off") || !("IntersectionObserver" in window)) {
    items.forEach((el) => show(el, "is-instant"));
    return;
  }
  const reduced = reduceMotion.matches;
  // 23/12, 20h25: slower, like film credits (before: 300 / 150)
  const TEXTS = reduced ? 300 : 800;   // texts fade (main.css, 12b, --arrive-texts)
  const GAP = 300;                     // between two images in view
  const LEAD = "80px";

  // This script can start a little after the texts: count the time already spent
  const head = document.querySelector(".page-project .project__head");
  const textFade = head && head.getAnimations().find((a) => a.animationName === "fade-in");
  const spent = textFade && textFade.startTime != null
    ? Math.max(0, document.timeline.currentTime - textFade.startTime) : 0;

  const sideways = strip.scrollWidth > strip.clientWidth + 1;
  const box = strip.getBoundingClientRect();
  const left = sideways ? Math.max(0, box.left) : 0;
  const right = sideways ? Math.min(innerWidth, box.right) : innerWidth;
  const inView = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.right > left && r.left < right && r.bottom > 0 && r.top < innerHeight;
  };

  const later = [];
  let n = 0;
  items.forEach((el) => {
    if (!inView(el)) { later.push(el); return; }
    const delay = reduced ? 0 : Math.max(0, TEXTS + n * GAP - spent);
    el.style.setProperty("--reveal-delay", `${Math.round(delay)}ms`);
    n += 1;
    requestAnimationFrame(() => show(el, reduced ? "is-quick" : "is-first"));
  });

  let firstCheck = true;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      observer.unobserve(el);
      // Found in view (or just at the edge) at the very first check: it joins
      // the images in view, in turn
      if (firstCheck) {
        const now = textFade && textFade.startTime != null ? document.timeline.currentTime - textFade.startTime : spent;
        const delay = reduced ? 0 : Math.max(0, TEXTS + n * GAP - now);
        el.style.setProperty("--reveal-delay", `${Math.round(delay)}ms`);
        n += 1;
        show(el, reduced ? "is-quick" : "is-first");
        return;
      }
      // Reduce motion, or seen late in a fast scroll: at once
      show(el, ...(reduced || entry.intersectionRatio > 0.5 ? ["is-instant"] : []));
    });
    firstCheck = false;
  }, {
    root: (sideways ? strip : document.getElementById("scroller")) || null,
    rootMargin: sideways ? `0px ${LEAD} 0px ${LEAD}` : `${LEAD} 0px ${LEAD} 0px`,
    threshold: [0, 0.5],
  });
  later.forEach((el) => observer.observe(el));
}

/* 2. Videos -----------------------------------------------------------------
   Always playing: muted, looping, with the browser's own autoplay (autoplay +
   muted + playsinline in the HTML). This script only pauses a video while it is
   off screen (saves battery, invisible) and restarts it when it comes back. */
function initVideos() {
  const blocks = document.querySelectorAll("[data-video]");
  if (!blocks.length) return;

  // A video with data-video-start (seconds): its first play begins there,
  // then it loops normally from 0. The jump is made as soon as the duration is
  // known, before any frame is drawn, so the first image never flashes.
  const startAt = (video) => {
    const start = parseFloat(video.dataset.videoStart);
    if (!(start > 0) || video.dataset.started) return;
    const jump = () => {
      if (video.dataset.started) return;
      video.dataset.started = "1";
      if (video.currentTime < start && start < video.duration) video.currentTime = start;
    };
    if (video.readyState >= 1) jump();
    else video.addEventListener("loadedmetadata", jump, { once: true });
  };

  const play = (video) => {
    startAt(video);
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

  // Videos with a still image underneath (data-video-fallback, e.g. Faith in Faces):
  // the video is hidden, and the still shows, when motion is reduced or when the
  // video cannot be played. While it loads, the still (and the poster) are seen.
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toStill = (block) => {
    const video = block.querySelector("video");
    video.pause();
    video.removeAttribute("autoplay");
    video.preload = "none";
    block.hidden = true;
    observer.unobserve(block);
  };

  // "poster" (gallery videos, no image underneath): the video stays, stopped
  // on its poster image, when motion is reduced; if it fails the poster stays.
  const toPoster = (block) => {
    const video = block.querySelector("video");
    video.pause();
    video.removeAttribute("autoplay");
    video.preload = "none";
    if (video.currentTime > 0) video.load();  // back to the poster
  };

  blocks.forEach((block) => {
    if (block.getAttribute("data-video-fallback") === "poster") {
      if (reduced) { toPoster(block); return; }
    } else if (block.hasAttribute("data-video-fallback")) {
      if (reduced) { toStill(block); return; }
      const video = block.querySelector("video");
      const source = video.querySelector("source");
      video.addEventListener("error", () => toStill(block));
      if (source) source.addEventListener("error", () => toStill(block));
      if (video.error) { toStill(block); return; }
    }
    // 30/12, 21h: the Index videos are started and paused by initIndexVideos
    if (!block.classList.contains("index-video")) observer.observe(block);
  });
}

/* 2b. Index videos (30/12, 21h) --------------------------------------------
   The covers with a video (front matter indexVideo): muted, looping,
   playsinline (index.njk, video shortcode). Only the video of the project
   shown plays: the active cover on desktop (.index-preview__item.is-active),
   the open row on phones and tablets (.index__item.is-open); every other one
   is paused. A video is loaded only once it is shown (preload none before):
   its still image stays under it while it loads, if it can't play, and in
   its place when motion is reduced (initVideos, data-video-fallback). */
function initIndexVideos() {
  const blocks = [...document.querySelectorAll(".index-video")];
  if (!blocks.length) return;
  const holder = (block) => block.closest(".index-preview__item, .index__item");
  const shown = (block) => {
    const box = holder(block);
    if (!box || block.hidden) return false;
    const on = box.classList.contains("index-preview__item") ? box.classList.contains("is-active") : box.classList.contains("is-open");
    return on && block.getClientRects().length > 0;   // its layout is the one on screen
  };
  const sync = () => blocks.forEach((block) => {
    const video = block.querySelector("video");
    if (shown(block)) {
      if (video.preload !== "auto") video.preload = "auto";
      video.muted = true;
      // 30/12, 21h35: back from the start each time the cover is shown again
      // (hover, phone row reopened). Before: it went on where it had paused.
      if (!block.dataset.onScreen && video.currentTime > 0) video.currentTime = 0;
      block.dataset.onScreen = "1";
      if (video.paused) video.play()?.catch(() => {});   // refused (Low Power Mode): the still stays
    } else {
      delete block.dataset.onScreen;
      if (!video.paused) video.pause();
    }
  });
  // The first project's videos have autoplay: the one of the layout not on
  // screen (desktop cover or phone row) stops as soon as it starts
  blocks.forEach((block) => block.querySelector("video").addEventListener("play", (event) => {
    if (!shown(block)) event.target.pause();
  }));
  const watch = new MutationObserver(sync);
  new Set(blocks.map(holder).filter(Boolean)).forEach((box) => watch.observe(box, { attributes: true, attributeFilter: ["class"] }));
  window.matchMedia("(min-width: 1024px) and (min-height: 600px)").addEventListener("change", sync);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) blocks.forEach((block) => block.querySelector("video").pause());
    else sync();
  });
  sync();
}

/* 3. Text scramble on short labels ------------------------------------------
   Characters shuffle, then resolve from left to right, in 350 ms (header nav
   and footer links, e-mail included). The labels are no longer in a mono font:
   the link keeps its resting width during the shuffle (no width jump), and a
   random character follows the case of the one it replaces. Off with "Reduce
   motion" and on touch screens.
   The real label is kept in aria-label so screen readers never hear the noise. */
function initScramble() {
  if (reduceMotion.matches || !finePointer.matches) return;
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-·";
  const lower = "abcdefghijklmnopqrstuvwxyz0123456789/_-·";
  const duration = 350;                       // before: 360

  document.querySelectorAll("[data-scramble]").forEach((el) => {
    const label = el.textContent.trim();
    el.setAttribute("aria-label", label);
    let frame = 0;
    const lock = () => {
      if (el.style.width) return;
      el.style.width = `${el.getBoundingClientRect().width}px`;
      el.style.whiteSpace = "nowrap";
      el.style.overflow = "hidden";
    };
    const unlock = () => {
      el.style.width = "";
      el.style.whiteSpace = "";
      el.style.overflow = "";
    };
    const random = (char) => {
      const set = char === char.toLowerCase() && char !== char.toUpperCase() ? lower : upper;
      return set[(Math.random() * set.length) | 0];
    };

    el.addEventListener("pointerenter", () => {
      cancelAnimationFrame(frame);
      lock();
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const settled = Math.floor(progress * label.length);
        el.textContent = [...label]
          .map((char, i) => (i < settled || char === " " ? char : random(char)))
          .join("");
        if (progress < 1) frame = requestAnimationFrame(tick);
        else {
          el.textContent = label;
          unlock();
        }
      };
      frame = requestAnimationFrame(tick);
    });
  });
}

/* 4. Index (Home) ----------------------------------------------------------
   The cover of the first project shows on the right as soon as the page
   opens. Hovering or focusing a project opens its row (roles + arrow, see
   CSS) and cross-fades to its cover (250 ms). Leaving the row closes it; the
   last cover shown stays until another project is hovered or focused.
   ↑ / ↓ move between projects from the keyboard. (The cover only exists on
   desktop screens: CSS.) */
/* Index, test "h" (desktop): the row of projects starts on the left edge of
   the visual. The visuals are centred and differ in width, so the reference
   is a square visual (the cover shape), as tall as the stage: its left edge
   doesn't move when another project is shown. The first title starts there,
   its asterisk hangs in the margin on the left. Sets --list-start on the list
   (main.css, section 15b); elsewhere (phones, ?index=classic) nothing. */
function alignIndexList() {
  const view = document.querySelector(".index-view--h");
  const stage = view?.querySelector(".index-hero__stage");
  const list = view?.querySelector(".index__list");
  if (!stage || !list) return;
  const desktop = window.matchMedia("(min-width: 1024px) and (min-height: 600px)");
  const align = () => {
    if (!desktop.matches || document.documentElement.classList.contains("index-classic")) {
      list.style.removeProperty("--list-start");
      return;
    }
    const box = stage.getBoundingClientRect();
    const side = Math.min(box.width, box.height);
    const edge = box.left + (box.width - side) / 2;          // left edge of a square visual
    const link = list.querySelector(".index__link");
    const star = list.querySelector(".index__star");
    const hang = star ? star.offsetWidth + (parseFloat(getComputedStyle(link).columnGap) || 0) : 0;
    const start = edge - list.getBoundingClientRect().left - hang;
    list.style.setProperty("--list-start", Math.max(0, Math.round(start)) + "px");
  };
  align();
  new ResizeObserver(align).observe(stage);
  desktop.addEventListener("change", align);
}

function initIndexPreview() {
  const links = [...document.querySelectorAll("[data-preview-target]")];
  const items = [...document.querySelectorAll("[data-preview]")];
  if (!links.length) return;

  // Test "editorial horizontal" (index.njk, .index-view--h; ?index=classic =
  // the previous composition): on desktop the list is a row at the bottom,
  // the selected project stays selected (title, roles, visual, asterisk)
  // until another one is hovered or focused; ← → move along the row.
  const features = [...document.querySelectorAll("[data-feature]")];
  const desktop = window.matchMedia("(min-width: 1024px) and (min-height: 600px)");
  const horizontal = () =>
    !!document.querySelector(".index-view--h") &&
    !document.documentElement.classList.contains("index-classic") &&
    desktop.matches;

  // Keyboard: arrow keys move through the list (Tab still works as usual)
  links.forEach((link, i) => {
    link.addEventListener("keydown", (event) => {
      const step = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      links[(i + step + links.length) % links.length].focus();
    });
  });

  const list = document.querySelector(".index__list");
  let current = null;
  let layer = 1;

  // Open row: only the hovered or focused one (null = all closed)
  const setRow = (slug) => {
    const index = links.findIndex((l) => l.dataset.previewTarget === slug);
    links.forEach((l, i) => l.parentElement.classList.toggle("is-active", i === index));
    list?.classList.toggle("has-active", index > -1);
  };

  // Cover on the right: changes only when another project is shown.
  // Cross-fade (CSS): the new cover fades in on top, the previous one fades
  // out at the same time, a bit faster. Quick hovers simply redirect the
  // fades already running (no queue, no flicker).
  // (Before: the previous covers stayed opaque underneath ("is-prev") until
  // the new one had fully appeared, then vanished at once: ghosting.)
  const showCover = (slug) => {
    if (slug === current) return;
    const next = items.find((item) => item.dataset.preview === slug);
    if (!next) return;
    items.forEach((item) => item.classList.toggle("is-active", item === next));
    next.style.zIndex = String(++layer);               // the new cover on top
    features.forEach((f) => f.classList.toggle("is-active", f.dataset.feature === slug));
    current = slug;
  };

  // Every cover loaded (and decoded) once the page is in: no blank frame on
  // the first hover of a project. Only the first one is loaded first (index.njk).
  const preload = () => items.forEach((item) => {
    const img = item.querySelector("img");
    if (!img) return;
    img.loading = "eager";
    img.decode?.().catch(() => {});
  });
  if (document.readyState === "complete") preload();
  else window.addEventListener("load", preload, { once: true });

  // Hovered or focused during the load animation: the cover shows at once
  const preview = document.querySelector(".index-preview");
  const show = (slug) => {
    preview?.getAnimations().forEach((animation) => animation.finish());
    setRow(slug);
    showCover(slug);
  };
  // 30/12: leaving the list keeps the last project shown active (row and
  // cover). Before: the row closed, unless the keyboard focus was on a row:
  //   if (horizontal()) return;
  //   const focused = links.find((l) => l.matches(":focus-visible"));
  //   setRow(focused ? focused.dataset.previewTarget : null);
  const release = () => {
    if (horizontal()) return;                         // test "h": the selection stays
    const focused = links.find((l) => l.matches(":focus-visible"));
    setRow(focused ? focused.dataset.previewTarget : (desktop.matches ? current : null));   // phones / tablets: unchanged
  };

  let lastPointer = "";
  // Mouse hover and keyboard focus only: on a touch screen one tap simply
  // opens the project (no row opening first, no second tap needed)
  links.forEach((link) => {
    link.addEventListener("pointerenter", (event) => {
      // 30/12, 16h40: a real mouse / trackpad, whatever the width (a tap on a
      // hybrid screen is "touch": no hover left behind).
      // Between (16h30): && desktop.matches (no hover below 1024 px)
      if (event.pointerType === "mouse") show(link.dataset.previewTarget);
    });
    link.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse") release();
    });
    link.addEventListener("focus", () => {
      if (link.matches(":focus-visible")) show(link.dataset.previewTarget);   // keyboard: visible on every layout
    });
    link.addEventListener("blur", () => requestAnimationFrame(release));   // after the next row got the focus
    // Touch on the desktop layout (iPad in landscape): a first tap shows the
    // project (row + cover), a tap on the shown row or on its cover opens it
    link.addEventListener("pointerdown", (event) => { lastPointer = event.pointerType; });
    link.addEventListener("click", (event) => {
      if (lastPointer === "mouse" || !desktop.matches || !lastPointer) return;
      // 30/12, 16h55: the title only shows the project; "View project →" opens it.
      // Before: a second tap on the shown title opened it
      //   (if (current === link.dataset.previewTarget) return;)
      event.preventDefault();
      show(link.dataset.previewTarget);
    });
  });

  // On arrival: the first project's cover (Faith In Faces), no row open.
  // The last cover shown stays when the pointer or the focus leaves the list.
  // (test-index-editorial: nothing on arrival, the cover hidden out of the list.)
  // Test "h": the first project selected, or, back from a project, that project
  let first = links[0].dataset.previewTarget;
  if (horizontal()) {
    try {
      const from = document.referrer && new URL(document.referrer);
      const back = from && from.origin === location.origin && links.find((l) => new URL(l.href).pathname === from.pathname);
      if (back) first = back.dataset.previewTarget;
    } catch (e) {}
  }
  showCover(first);
  // 30/12: the first project (Faith in Faces) active from the start, as on
  // hover (asterisk, light title, arrow). Before: if (horizontal()) setRow(first);
  if (desktop.matches) setRow(first);   // desktop with the cover on the right (phones: initIndexAccordion)

  if (list) reserveListHeight(list, horizontal);
}

/* Index on phones and tablets (30/12): rows that unfold like dividers.
   The first project is open on arrival, its cover and "View project ↗"
   under the title; a tap on another title opens that one and folds the
   previous one (one open at a time); a tap on the open title opens the
   project. The cover and "View project" open the project. Desktop
   (≥ 1024 px): nothing here, every title is a plain link. */
function initIndexAccordion() {
  const rows = [...document.querySelectorAll(".page-home .index__item")];
  if (!rows.some((row) => row.querySelector(".index__panel"))) return;
  const folding = window.matchMedia("(max-width: 1023.98px)");
  let open = null;

  const setOpen = (row, scroll = false) => {
    open = row;
    rows.forEach((r) => {
      const isOpen = r === row;
      r.classList.toggle("is-open", isOpen);
      const link = r.querySelector(".index__link");
      const panel = r.querySelector(".index__panel");
      if (folding.matches) link.setAttribute("aria-expanded", String(isOpen));
      if (panel) {
        panel.inert = !isOpen;                       // closed: its links out of reach
        const img = panel.querySelector("img");
        if (isOpen && img) img.loading = "eager";
      }
    });
    if (scroll && row) {
      // once unfolded, the whole row in view (natural scroll, nothing forced)
      setTimeout(() => row.scrollIntoView({ block: "nearest", behavior: reduceMotion.matches ? "auto" : "smooth" }), 480);
    }
  };

  const apply = () => {
    if (folding.matches) {
      rows.forEach((r) => r.querySelector(".index__link").setAttribute("aria-controls", r.querySelector(".index__panel")?.id || ""));
      setOpen(open || rows[0]);
    } else {
      rows.forEach((r) => {
        const link = r.querySelector(".index__link");
        link.removeAttribute("aria-expanded");
        link.removeAttribute("aria-controls");
        const panel = r.querySelector(".index__panel");
        if (panel) panel.inert = true;
      });
    }
  };

  // 30/12, 16h55: on a touch screen the title only unfolds (the open one
  // stays open); "View project →" on its line opens the project. With a
  // mouse in a narrow window, a click on the open title still opens it.
  let lastPointer = "";
  rows.forEach((row) => {
    const link = row.querySelector(".index__link");
    link.addEventListener("pointerdown", (event) => { lastPointer = event.pointerType; });
    link.addEventListener("click", (event) => {
      if (!folding.matches) return;                     // desktop layout: initIndexPreview
      if (row === open && lastPointer === "mouse") return;   // mouse: the open title goes to the project
      event.preventDefault();
      if (row !== open) setOpen(row, true);
    });
  });
  folding.addEventListener?.("change", apply);
  apply();
}

/* The Index list is centred on screen. An open row is taller than a closed one,
   so without help the whole list would shift by half that difference on hover.
   This measures the list with each row open in turn (transitions off, nothing
   painted) and keeps the tallest height as its minimum: the centred block then
   has the same height whatever row is open. Measured again on resize, once the
   fonts are loaded and when the Index view comes back. */
function reserveListHeight(list, horizontal = () => false) {
  const rows = [...list.children];
  const measure = () => {
    if (!list.offsetParent) return;                 // not displayed
    if (horizontal()) { list.style.minHeight = ""; return; }   // test "h": a row, nothing to reserve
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
  measure();
}



/* 5. Custom cursor (mouse only) -------------------------------------------------
   Two outlined circles that follow the pointer; the halo opens over links and buttons.
   The page keeps the native cursor until the first mouse move. */
function initCursor() {
  // The cursor itself (element, position, following the mouse, links) lives
  // in base.njk, in a small script that runs as soon as the page starts, so
  // it follows the mouse at once, even while the rest of the page loads.
  // (Before: all here, so the circle stayed still until this file had loaded
  // (it waits for the stylesheets and fonts), while the arrow moved.)
  const cursor = document.getElementById("cursor");
  if (!finePointer.matches || !cursor) { cursor?.remove(); return; }

  // The browser sometimes shows its arrow again after a navigation (new
  // page, Back, end of a page transition) until the mouse moves. Changing
  // the (invisible) cursor for two frames makes it recompute the cursor
  // under the pointer at once (main.css, 13, "cursor-refresh").
  const root = document.documentElement;
  const refreshNativeCursor = () => {
    if (!root.classList.contains("has-cursor")) return;
    root.classList.add("cursor-refresh");
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("cursor-refresh")));
  };
  // Off for now: switching cursors could itself flash the arrow. Before:
  // refreshNativeCursor(); on load, pageshow, end of a page transition,
  // after 400 / 900 / 1600 ms and when the tab comes back.
  void refreshNativeCursor;
}

/* 6. Image strip (project pages) ----------------------------------------------
   The images scroll horizontally, right to left (CSS, section 17).
   - Wheel: a vertical wheel or swipe moves the strip, with a soft glide. On
     desktop it works anywhere on the page; on phones and short windows (the
     page scrolls) only over the strip, then the page goes on when the strip
     reaches its end. A sideways trackpad swipe is left to the browser.
   - Mouse: drag the strip, it glides on a little when released.
   - Keyboard: ← → go to the previous / next image (on desktop also ↑ ↓,
     Page Up / Page Down), Home / End to the start / end. Tab reaches the
     strip and the More projects links.
   - Touch: native swipe, settling on each image (CSS scroll-snap).
   - The thin line under the strip follows the position.
   Returns a function the About overlay uses to move the strip under it. */
function initStrip() {
  const strip = document.querySelector("[data-strip]");
  if (!strip) return null;
  // Layout test "two columns" (only with ?project=columns; the strip stays the default):
  // the images scroll with the page, see initColumns
  if (document.documentElement.classList.contains("project-columns")) return initColumns(strip);
  const root = document.documentElement;
  const track = strip.firstElementChild;
  const items = [...strip.querySelectorAll("[data-strip-item]")];
  const progress = document.querySelector("[data-strip-progress]");
  const prevButton = document.querySelector("[data-strip-prev]");
  const nextButton = document.querySelector("[data-strip-next]");
  const scroller = document.getElementById("scroller");
  // Same condition as the "everything in one screen" layout in main.css
  const oneScreen = window.matchMedia("(min-width: 768px) and (min-height: 540px)");

  const maxScroll = () => strip.scrollWidth - strip.clientWidth;
  const clamp = (x) => Math.max(0, Math.min(maxScroll(), x));
  const aboutOpen = () => root.classList.contains("about-open");
  const pageScrolls = () => scroller && scroller.scrollHeight > scroller.clientHeight + 1;

  /* Glide: the strip moves towards `target`. Its speed is proportional to
     the distance left (the same feel as before: quick start, soft landing),
     with three refinements:
     - Drawer with a damper: in the last ~¾ of a screen before the end, going
       forwards, the strip brakes earlier and more gently (GLIDE_END instead of
       GLIDE), so the last image and More projects slide in and settle.
       Going back it is as quick as everywhere else.
     - It never crawls: the last pixels are covered at a small minimum speed
       and the position is rounded to the screen's pixels, so it arrives in a
       finite time, exactly, without the 1 px stutter of an endless ease.
     - The speed itself changes smoothly (no jump when the wheel adds to the
       target, never past the target), and the wheel is never blocked.
     While it moves fast the strip gets .is-moving: links under a still mouse
     don't light up as they pass (see CSS, section 17). */
  const GLIDE = 9;          // per second: share of the distance covered (≈ the former 0.14 per frame)
  const GLIDE_END = 4;      // per second, at the very end (softer, longer landing)
  const MIN_SPEED = 90;     // px per second: the last pixels
  const RESPONSE = 30;      // per second: how fast the speed follows (no jerk, no lag)
  let pos = strip.scrollLeft;
  let target = pos;
  let speed = 0;            // px per second
  let frame = 0;
  let lastTime = 0;
  const pixel = () => 1 / (window.devicePixelRatio || 1);
  const damperZone = () => strip.clientWidth * 0.75;
  const step = (now) => {
    const dt = Math.min(lastTime ? (now - lastTime) / 1000 : 1 / 60, 1 / 20);
    lastTime = now;
    const distance = target - pos;
    // 0 far from the end, 1 at the end; only going forwards
    const toEnd = distance > 0 ? Math.max(0, 1 - (maxScroll() - pos) / damperZone()) : 0;
    const ease = toEnd * toEnd * (3 - 2 * toEnd);              // smoothstep
    const rate = GLIDE + (GLIDE_END - GLIDE) * ease;
    const wanted = Math.sign(distance) * Math.max(Math.abs(distance) * rate, MIN_SPEED);
    speed += (wanted - speed) * Math.min(1, dt * RESPONSE);
    let next = pos + speed * dt;
    if ((distance > 0 && next >= target) || (distance < 0 && next <= target) || Math.abs(distance) < pixel()) {
      next = target;                                           // arrives, never beyond
      speed = 0;
    }
    pos = next;
    strip.scrollLeft = Math.round(pos / pixel()) * pixel();
    strip.classList.toggle("is-moving", Math.abs(speed) > 600);
    if (pos === target) {
      frame = 0;
      lastTime = 0;
      strip.classList.remove("is-moving");
    } else {
      frame = requestAnimationFrame(step);
    }
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    speed = 0;
    strip.classList.remove("is-moving");
  };
  const glideTo = (x) => {
    target = clamp(x);
    if (!motionAllowed()) {                                    // reduced motion: straight there
      stop();
      pos = target;
      strip.scrollLeft = target;
      return;
    }
    if (!frame) {
      pos = strip.scrollLeft;
      frame = requestAnimationFrame(step);
    }
  };
  // Moves by dx if the strip can still go that way; says if it moved
  const moveBy = (dx) => {
    const from = frame ? target : strip.scrollLeft;
    if ((dx > 0 && from >= maxScroll() - 1) || (dx < 0 && from <= 1)) return false;
    glideTo(from + dx);
    return true;
  };

  /* Position line, and the arrows' state at the start / end */
  const update = () => {
    if (!progress) return;
    const visible = strip.clientWidth / strip.scrollWidth;
    progress.hidden = visible >= 0.999;
    progress.style.setProperty("--thumb", visible.toFixed(4));
    progress.style.setProperty("--offset", (strip.scrollLeft / strip.clientWidth).toFixed(4));
    prevButton?.setAttribute("aria-disabled", String(strip.scrollLeft <= 1));
    nextButton?.setAttribute("aria-disabled", String(strip.scrollLeft >= maxScroll() - 1));
  };
  strip.addEventListener("scroll", () => {
    if (!frame) pos = target = strip.scrollLeft;   // moved by touch, keys, restore…
    update();
  }, { passive: true });
  // Size change (window, an image or a font arriving): keep a glide going
  // towards its (re-clamped) target instead of stopping it short
  new ResizeObserver(() => {
    target = clamp(target);
    if (!frame) pos = target = clamp(strip.scrollLeft);
    update();
  }).observe(track);
  update();

  /* Wheel and trackpad */
  document.addEventListener("wheel", (event) => {
    if (aboutOpen() || event.ctrlKey) return;               // About has its own rule; ctrl = zoom
    if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;   // sideways: native
    const anywhere = oneScreen.matches && !pageScrolls();
    if (!anywhere && !strip.contains(event.target)) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? strip.clientWidth : 1;
    if (moveBy(event.deltaY * unit)) event.preventDefault();
  }, { passive: false });

  /* Keyboard: previous / next image */
  const starts = () => {
    const origin = strip.getBoundingClientRect().left - strip.scrollLeft
      + parseFloat(getComputedStyle(track).paddingLeft);
    return items.map((item) => clamp(item.getBoundingClientRect().left - origin));
  };
  const goTo = (direction) => {
    const from = frame ? target : strip.scrollLeft;
    const list = starts();
    let next = direction > 0
      ? list.find((x) => x > from + 2)
      : list.reverse().find((x) => x < from - 2);
    if (next === undefined) next = direction > 0 ? maxScroll() : 0;
    glideTo(next);
  };
  /* Arrows under the strip: previous / next image, same glide as the keys */
  prevButton?.addEventListener("click", () => goTo(-1));
  nextButton?.addEventListener("click", () => goTo(1));

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || aboutOpen()) return;
    if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
    const desktop = oneScreen.matches && !pageScrolls();
    const inStrip = strip.contains(event.target);
    const keys = { ArrowRight: 1, ArrowLeft: -1 };
    if (desktop) Object.assign(keys, { ArrowDown: 1, ArrowUp: -1, PageDown: 1, PageUp: -1 });
    if (keys[event.key]) {
      event.preventDefault();
      goTo(keys[event.key]);
    } else if ((desktop || inStrip) && (event.key === "Home" || event.key === "End")) {
      event.preventDefault();
      glideTo(event.key === "Home" ? 0 : maxScroll());
    }
  });

  /* Mouse drag */
  let drag = null;
  let blockClick = false;
  strip.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    stop();
    drag = { x: event.clientX, left: strip.scrollLeft, lastX: event.clientX, lastT: event.timeStamp, speed: 0, moved: false };
  });
  window.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 5) return;          // a click, not a drag
    if (!drag.moved) {
      drag.moved = true;
      strip.classList.add("is-dragging");
    }
    const dt = Math.max(event.timeStamp - drag.lastT, 1);
    drag.speed = (event.clientX - drag.lastX) / dt;        // px per ms
    drag.lastX = event.clientX;
    drag.lastT = event.timeStamp;
    pos = target = clamp(drag.left - dx);
    strip.scrollLeft = pos;
  });
  const endDrag = (event) => {
    if (!drag) return;
    if (drag.moved) {
      strip.classList.remove("is-dragging");
      blockClick = true;                                    // releasing on a link doesn't open it
      setTimeout(() => (blockClick = false), 0);
      const still = event.timeStamp - drag.lastT > 80;      // stopped before releasing
      if (!still && motionAllowed()) {
        glideTo(strip.scrollLeft - drag.speed * 300);
        speed = -drag.speed * 1000;                        // the throw continues at the hand's speed
      }
    }
    drag = null;
  };
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  strip.addEventListener("click", (event) => {
    if (!blockClick) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  strip.addEventListener("dragstart", (event) => event.preventDefault());
  strip.addEventListener("touchstart", stop, { passive: true });

  // Under the About overlay: the wheel moves the strip (desktop layout)
  return (dy) => oneScreen.matches && !pageScrolls() && moveBy(dy);
}

/* Project pages, layout test "two columns" (main.css, section 17b).
   The images scroll vertically with the page (native scroll, wheel, trackpad,
   touch). Added here:
   - The left column (title, text, Client / Roles) stays in place only when
     it fits in the window (.is-sticky); taller, it scrolls with the page.
   - Keyboard, when focus is not in a field: ↓ / ↑ go to the next / previous
     image, Home / End to the start / the end (Page Up / Down stay native).
   Returns nothing for About: its wheel scrolls #scroller, the page itself. */
function initColumns(strip) {
  const root = document.documentElement;
  const scroller = document.getElementById("scroller");
  const head = document.querySelector(".project__head");
  const items = [...strip.querySelectorAll("[data-strip-item], .more")];
  const desktop = window.matchMedia("(min-width: 1024px)");
  if (!scroller) return null;

  const fit = () => {
    if (!head) return;
    const free = scroller.clientHeight
      - (parseFloat(getComputedStyle(scroller).paddingTop) || 0)
      - (parseFloat(getComputedStyle(scroller).paddingBottom) || 0);
    head.classList.toggle("is-sticky", desktop.matches && head.offsetHeight <= free - 16);
  };
  fit();
  if (head) new ResizeObserver(fit).observe(head);
  window.addEventListener("resize", fit);

  const top = () => parseFloat(getComputedStyle(scroller).paddingTop) || 0;
  const goTo = (direction) => {
    const now = scroller.scrollTop;
    const base = scroller.getBoundingClientRect().top + top();
    const starts = items.map((item) => Math.round(item.getBoundingClientRect().top - base + now));
    let next = direction > 0
      ? starts.find((y) => y > now + 2)
      : starts.reverse().find((y) => y < now - 2);
    if (next === undefined) next = direction > 0 ? scroller.scrollHeight : 0;
    scroller.scrollTo({ top: next, behavior: motionAllowed() ? "smooth" : "instant" });
  };
  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (root.classList.contains("about-open")) return;
    if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
    const keys = { ArrowDown: 1, ArrowUp: -1 };
    if (keys[event.key]) {
      event.preventDefault();
      goTo(keys[event.key]);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      scroller.scrollTo({ top: event.key === "Home" ? 0 : scroller.scrollHeight, behavior: motionAllowed() ? "smooth" : "instant" });
    }
  });
  return null;
}

/* 7. About overlay ---------------------------------------------------------------
   About opens over the current page with a fade (CSS, section 16), and the
   address becomes /about/: Back, Escape, a click or tap outside the links,
   About again, or Projects (on the Index) close it and the page underneath is
   exactly as it was. Clicks never reach the page underneath (it is inert). The page underneath keeps scrolling while About stays still,
   and keeps that new position on close. Opening the link in a new tab still works. */
function initAboutOverlay(scrollStrip) {
  const overlay = document.querySelector("[data-about-overlay]");
  if (!overlay) return;
  const root = document.documentElement;
  const aboutLinks = [...document.querySelectorAll('a[href="/about/"]')].filter((a) => !overlay.contains(a));
  const navLinks = [...document.querySelectorAll(".site-nav a")];
  const scroller = document.getElementById("scroller");
  // The header and the footer stay usable above About; the page doesn't
  const background = [...document.querySelectorAll("#scroller > main")];
  const isHome = location.pathname === "/";
  const pageTitle = document.title;
  const activeBefore = navLinks.map((a) => [a, a.classList.contains("is-active"), a.getAttribute("aria-current")]);
  let lastFocus = null;

  const isOpen = () => root.classList.contains("about-open");
  // The projects underneath keep scrolling: the wheel (and a swipe, when About
  // has nothing to scroll itself) is passed on to the scrolling area, which is
  // inert otherwise (no clicks, no focus). Its position stays as reached.
  // 31/12: on phones the inner block scrolls, between the header and the footer (main.css, 16).
  // Before: overlay.scrollHeight > overlay.clientHeight + 1 (the overlay only)
  const inner = overlay.querySelector(".about-overlay__inner");
  const overlayScrolls = () => [overlay, inner].some((el) => el && el.scrollHeight > el.clientHeight + 1);
  // On a project page (desktop) the images move sideways, elsewhere the page scrolls
  const scrollUnder = (dy) => scrollStrip?.(dy) || scroller?.scrollBy({ top: dy, behavior: "instant" });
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
    overlay.focus({ preventScroll: true });   // Escape and Tab work at once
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
      if (isOpen()) return close();            // About again: closes
      history.pushState({ aboutOverlay: true }, "", "/about/");
      show();
    })
  );

  /* Click or tap on anything that isn't a link: closes, with the same fade.
     Not after selecting text, nor after a swipe or a long press on a touch
     screen (scrolling, selecting), so only a real tap counts. */
  const interactive = "a, button, input, textarea, select, label, summary, [role='button']";
  let press = null;
  overlay.addEventListener("pointerdown", (event) => {
    press = { x: event.clientX, y: event.clientY, t: event.timeStamp, touch: event.pointerType !== "mouse" };
  });
  overlay.addEventListener("click", (event) => {
    if (!isOpen() || event.target.closest(interactive)) return;
    if (String(window.getSelection()).trim()) return;
    if (press) {
      const moved = Math.hypot(event.clientX - press.x, event.clientY - press.y) > 10;
      const long = press.touch && event.timeStamp - press.t > 500;
      if (moved || long) return;
    }
    close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) close();
  });
  // On the Index, Projects (and the name) simply close About
  if (isHome) {
    document.querySelectorAll('.site-header a[href="/"]').forEach((link) =>
      link.addEventListener("click", (event) => {
        if (!isOpen()) return;
        event.preventDefault();
        close();
      })
    );
  }
  window.addEventListener("popstate", (event) => {
    if (event.state?.aboutOverlay) show();
    else hide();
  });
  // Page restored from the back/forward cache with About open
  if (history.state?.aboutOverlay) show();
}

initReveal();
initGalleryFade();
initVideos();
initScramble();
initIndexPreview();
initIndexAccordion();
initIndexVideos();   // 30/12, 21h: after the preview and the accordion (their first active / open row)
alignIndexList();
initCursor();
initAboutOverlay(initStrip());
