(() => {
  "use strict";

  const site = window.SITE;
  const projects = window.PROJECTS || [];
  const $ = (id) => document.getElementById(id);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function el(tag, props = {}, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter((child) => child != null));
    return node;
  }
  const lines = (parts) => parts.flatMap((part, i) => (i ? [el("br"), part] : [part]));

  /* Intro: one sentence on the page's own ground, then it dissolves. Any input skips it. */
  const intro = $("intro");
  $("intro-text").append(...lines(site.intro));
  const skipEvents = ["pointerdown", "keydown", "wheel", "touchmove"];
  const skipIntro = () => {
    intro.classList.add("is-skipped");
    skipEvents.forEach((type) => removeEventListener(type, skipIntro));
  };
  skipEvents.forEach((type) => addEventListener(type, skipIntro, { passive: true }));
  intro.addEventListener("animationend", (event) => {
    if (event.target !== intro) return;
    skipEvents.forEach((type) => removeEventListener(type, skipIntro));
    intro.remove();
  });

  /* Centre sentence: location and local time appear on hover, hide again on scroll down. */
  const TIMEZONES = {
    seoul: "Asia/Seoul", london: "Europe/London", paris: "Europe/Paris", milan: "Europe/Rome",
    berlin: "Europe/Berlin", amsterdam: "Europe/Amsterdam", copenhagen: "Europe/Copenhagen",
    lisbon: "Europe/Lisbon", "new york": "America/New_York", "los angeles": "America/Los_Angeles",
    tokyo: "Asia/Tokyo", "hong kong": "Asia/Hong_Kong", singapore: "Asia/Singapore",
    taipei: "Asia/Taipei", bangkok: "Asia/Bangkok", sydney: "Australia/Sydney",
  };

  function clockFormat() {
    const timeZone = site.timezone || TIMEZONES[site.currentCity.trim().toLowerCase()];
    const options = { weekday: "long", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" };
    if (!timeZone) {
      console.warn(`config.js: no time zone known for "${site.currentCity}". Set "timezone", e.g. "Europe/Vienna".`);
      return null;
    }
    try {
      return new Intl.DateTimeFormat("en-GB", { ...options, timeZone });
    } catch {
      console.warn(`config.js: "${timeZone}" is not a valid time zone.`);
      return null;
    }
  }
  const clock = clockFormat();
  // An unknown city shows no time rather than the visitor's own, which would be wrong.
  const now = () => {
    if (!clock) return "";
    const part = Object.fromEntries(clock.formatToParts(new Date()).map((p) => [p.type, p.value]));
    return `${part.weekday} ${part.hour}:${part.minute}:${part.second}`;
  };

  // Each side is one line of text, shown as is on hover.
  function setText(node, text) {
    let span = node.firstElementChild;
    if (!span) node.append((span = el("span")));
    if (span.textContent !== text) span.textContent = text;
    node.setAttribute("aria-label", text);
  }

  const where = $("where");
  const left = $("side-left");
  const right = $("side-right");
  $("statement").append(...lines(site.statement));
  $("based").textContent = site.based;
  $("availability").textContent = site.availability;
  setText(left, `Currently in ${site.currentCity}`);
  left.append($("availability"));
  const tick = () => {
    setText(right, now());
    setTimeout(tick, 1000 - (Date.now() % 1000));
  };
  tick();


  let lastY = scrollY;
  let lastScroll = 0;
  const open = (event) => {
    // The page moving under a still cursor is not a hover.
    if (event.type === "pointermove" && performance.now() - lastScroll < 250) return;
    where.classList.add("is-open");
  };
  for (const node of [$("statement"), $("based")]) {
    node.addEventListener("pointermove", open);
    node.addEventListener("click", open);
  }

  /* Index: each tile is a project. Click goes there, scrolling lights the current one. */
  const tiles = $("index-tiles");
  const sections = [];
  const buttons = [];
  let current = -1;

  const setCurrent = (i) => {
    if (i === current) return;
    buttons[current]?.classList.remove("is-current");
    buttons[current]?.removeAttribute("aria-current");
    buttons[i]?.classList.add("is-current");
    buttons[i]?.setAttribute("aria-current", "true");
    current = i;
  };

  const asset = (project, file) => `projects/${encodeURIComponent(project.id)}/${encodeURIComponent(file)}`;

  /* Images: press and drag to run through a project's frames; a flick keeps them running briefly. */
  const PLACEHOLDER_FRAMES = 12;
  const PLACEHOLDER_TONES = ["#dcdcda", "#cfd3d2", "#e6dedd", "#b9bcbb", "#efeeec", "#d9cfc6", "#a9adae", "#e9d9dd", "#c6c8c2", "#8f9292", "#e2e4e4", "#d3c9cb"];

  function buildFrames(project, index) {
    const box = el("div", { className: "frames", tabIndex: 0 });
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", `${project.title} images, drag or use the arrow keys`);
    box.style.aspectRatio = project.ratio || "942 / 610";
    const images = project.images.map((file, i) => {
      const image = el("img", { className: "frame", alt: `${project.title}, image ${i + 1}`, draggable: false, decoding: "async" });
      image.dataset.src = asset(project, file);
      return image;
    });
    // A project with no images yet gets solid boxes, so the drag can still be tried.
    const fillers = images.length ? 0 : PLACEHOLDER_FRAMES;
    const frames = images.concat(Array.from({ length: fillers }, (_, i) => {
      const block = el("div", { className: "frame" });
      block.style.background = PLACEHOLDER_TONES[(i + index * 5) % PLACEHOLDER_TONES.length];
      return block;
    }));
    box.append(...frames);

    let shown = -1;
    const show = (position) => {
      const next = ((Math.round(position) % frames.length) + frames.length) % frames.length;
      if (next === shown) return;
      frames[shown]?.classList.remove("is-shown");
      frames[next].classList.add("is-shown");
      shown = next;
    };
    show(0);

    const load = () => images.forEach((image) => {
      if (!image.dataset.src) return;
      image.src = image.dataset.src;
      delete image.dataset.src;
    });
    new IntersectionObserver((entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      load();
      observer.disconnect();
    }, { rootMargin: "100% 0px" }).observe(box);

    let position = 0;
    let velocity = 0; // frames per ms
    let drag = null;
    let raf = 0;
    let rewinding = false;
    // One pull across the image passes roughly every frame, within a comfortable range.
    const pixelsPerFrame = () => Math.min(64, Math.max(16, box.clientWidth / (frames.length * 1.3)));

    const settle = () => {
      cancelAnimationFrame(raf);
      rewinding = false;
      position = shown;
      velocity = 0;
    };
    box.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      settle();
      drag = { id: event.pointerId, startX: event.clientX, x: event.clientX, t: event.timeStamp, moved: false };
      box.setPointerCapture(event.pointerId);
      box.classList.add("is-dragging");
    });
    box.addEventListener("pointermove", (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const delta = (event.clientX - drag.x) / pixelsPerFrame();
      const elapsed = Math.max(1, event.timeStamp - drag.t);
      position += delta;
      velocity = velocity * 0.6 + (delta / elapsed) * 0.4;
      drag.x = event.clientX;
      drag.t = event.timeStamp;
      if (Math.abs(event.clientX - drag.startX) > 4) drag.moved = true;
      show(position);
    });
    const release = (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const { moved, t } = drag;
      drag = null;
      box.classList.remove("is-dragging");
      if (!moved) {
        if (event.type === "pointerup") {
          const rect = box.getBoundingClientRect();
          show(shown + (event.clientX < rect.left + rect.width / 2 ? -1 : 1));
        }
        return settle();
      }
      if (event.timeStamp - t > 80 || reducedMotion.matches) return settle();
      velocity = Math.max(-0.05, Math.min(0.05, velocity));
      let last = performance.now();
      const coast = (time) => {
        const elapsed = Math.max(0, Math.min(40, time - last));
        last = time;
        position += velocity * elapsed;
        velocity *= Math.exp(-elapsed / 260);
        show(position);
        if (Math.abs(velocity) > 0.0015) raf = requestAnimationFrame(coast);
        else settle();
      };
      raf = requestAnimationFrame(coast);
    };
    box.addEventListener("pointerup", release);
    box.addEventListener("pointercancel", release);
    box.addEventListener("keydown", (event) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!step) return;
      event.preventDefault();
      show(shown + step);
      settle();
    });
    // Scrolling up winds the images back to the first one, frame by frame, like a quick rewind.
    const rewind = () => {
      if (drag || rewinding || shown === 0) return;
      settle();
      if (reducedMotion.matches) { show(0); position = 0; return; }
      rewinding = true;
      const interval = Math.min(70, 900 / shown);
      let last = performance.now();
      const step = (time) => {
        if (time - last >= interval) { last = time; show(shown - 1); }
        if (shown > 0) raf = requestAnimationFrame(step);
        else { rewinding = false; position = 0; }
      };
      raf = requestAnimationFrame(step);
    };
    return { box, rewind };
  }
  const rewinds = [];

  projects.forEach((project, i) => {
    const { box, rewind } = buildFrames(project, i);
    rewinds.push(rewind);
    const section = el("article", { className: "project", id: project.id },
      box,
      el("div", { className: "caption" },
        el("h2", {}, ...lines([project.title, project.year].filter(Boolean)))),
      project.roles.length ? el("ul", { className: "roles" }, ...project.roles.map((role) => el("li", { textContent: role }))) : null,
      project.description ? el("p", { className: "description", textContent: project.description }) : null);
    sections.push(section);
    $("projects").append(section);

    const tile = el("button", { className: "tile", type: "button" });
    tile.setAttribute("aria-label", project.title);
    const thumb = project.thumb || project.images[0];
    if (thumb) tile.style.backgroundImage = `url("${asset(project, thumb)}")`;
    tile.addEventListener("click", () =>
      section.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" }));
    buttons.push(tile);
    tiles.append(tile);
  });

  const track = () => {
    const line = innerHeight * 0.5;
    let found = -1;
    if (scrollY > 40) {
      sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= line) found = i; });
    }
    setCurrent(found);
  };
  addEventListener("scroll", () => {
    if (scrollY > lastY && scrollY > 4) where.classList.remove("is-open");
    if (scrollY < lastY) rewinds.forEach((rewind) => rewind());
    lastY = scrollY;
    lastScroll = performance.now();
    track();
  }, { passive: true });
  addEventListener("resize", track);
  track();

  document.querySelector(".name").addEventListener("click", (event) => {
    event.preventDefault();
    scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
  });

  /* About */
  const external = (label, href) => {
    if (!href) return el("span", { className: "pending", textContent: label });
    return el("a", { href, target: "_blank", rel: "noopener", textContent: label });
  };
  function aboutBlock(block) {
    const list = el("ul");
    for (const item of block.items || []) {
      list.append(el("li", { className: "entry" }, item.title,
        ...item.meta.map((text) => el("span", { className: "meta", textContent: text }))));
    }
    for (const text of block.list || []) list.append(el("li", { textContent: text }));
    for (const link of block.links || []) list.append(el("li", {}, external(link.label, link.href)));
    for (const text of block.text || []) list.append(el("li", { className: "entry", textContent: text }));
    return el("div", {}, block.heading ? el("h2", { textContent: block.heading }) : null, list);
  }
  $("about").append(el("div", { className: "about-grid" },
    ...site.about.flat().map((cell) => el("div", { className: "about-cell" }, ...cell.map(aboutBlock)))));

  /* Footer: the email, at the very end of the page. */
  $("footer").append(el("a", { href: `mailto:${site.contact.email}`, textContent: site.contact.email }));

  /* Contact */
  const [mailbox, domain] = site.contact.email.split("@");
  const email = el("span", { className: "email" }, `${mailbox}@`, el("wbr"), domain);
  const copy = el("button", { className: "copy", type: "button", textContent: "Copy" });
  copy.setAttribute("aria-live", "polite");
  let copyTimer = 0;
  copy.addEventListener("click", async () => {
    let done = false;
    try {
      await navigator.clipboard.writeText(site.contact.email);
      done = true;
    } catch {
      getSelection().selectAllChildren(email);
      done = document.execCommand("copy");
    }
    copy.textContent = done ? "Copied" : "Press Cmd/Ctrl + C";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { copy.textContent = "Copy"; }, 1600);
  });
  $("contact").append(el("ul", {}, el("li", {}, email, copy), el("li", {}, external("LinkedIn", site.contact.linkedin))));

  /* Both share the left columns, so opening one closes the other. */
  const toggles = [
    [document.querySelector(".nav-about"), $("about")],
    [document.querySelector(".nav-contact"), $("contact")],
  ];
  const setOpen = (target) => toggles.forEach(([button, panel]) => {
    panel.hidden = panel !== target;
    button.setAttribute("aria-expanded", String(panel === target));
  });
  toggles.forEach(([button, panel]) => button.addEventListener("click", () => setOpen(panel.hidden ? panel : null)));
  addEventListener("keydown", (event) => { if (event.key === "Escape") setOpen(null); });
})();
