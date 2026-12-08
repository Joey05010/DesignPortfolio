(() => {
  const { SITE, PROJECTS, DISCIPLINES } = window;
  const $ = (s, el = document) => el.querySelector(s);
  const desktop = $("#desktop"), layer = $("#windows"), iconsEl = $("#icons");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = () => innerWidth <= 760;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const folder = id => DISCIPLINES.find(d => d.id === id);
  const inFolder = id => PROJECTS.filter(p => p.disciplines.includes(id));
  const project = slug => PROJECTS.find(p => p.slug === slug);
  const fileName = p => `${p.title}.pdf`;
  const coverOf = p => (p.tiles && p.tiles[0] && p.tiles[0].cover) || (p.media.find(m => m.img) || {}).img;

  $("#linkedin").href = SITE.linkedin;

  /* ---------- clock (Eswatini time) ---------- */
  const clock = $("#clock");
  const tick = () => {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: SITE.timeZone });
    clock.dateTime = now.toISOString();
  };
  tick(); setInterval(tick, 20000);

  /* ---------- wallpaper wordmark: fit to the width ---------- */
  const mark = $(".wall-mark");
  function fitMark() {
    mark.style.setProperty("--mark-size", "100px");
    const w = mark.getBoundingClientRect().width || 1;
    const gut = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gut"));
    mark.style.setProperty("--mark-size", (100 * (desktop.clientWidth - gut * 2) / w) + "px");
  }
  addEventListener("resize", fitMark);
  document.fonts && document.fonts.ready.then(fitMark);
  fitMark();

  /* ---------- desktop icons ---------- */
  const docIcon = (img, text) => text
    ? `<span class="docicon text" aria-hidden="true"><span class="lines">${"<i></i>".repeat(7)}</span></span>`
    : `<span class="docicon" aria-hidden="true"><img class="thumb" src="${img}" alt="" loading="lazy"><span class="lines"><i></i><i></i><i></i></span></span>`;

  iconsEl.innerHTML = DISCIPLINES.map(d => {
    const items = inFolder(d.id);
    const peeks = items.slice(0, 2).map(p => `<span class="peek" style="background-image:url('${coverOf(p)}')"></span>`).join("");
    return `<li><a class="icon" href="#/f/${d.id}" data-route="#/f/${d.id}">
      <span class="folder${items.length ? "" : " is-empty"}" aria-hidden="true">${peeks}</span>
      <span class="icon-label">${esc(d.label)}<small>${items.length ? `${items.length} ${items.length === 1 ? "item" : "items"}` : "Empty"}</small></span>
    </a></li>`;
  }).join("") + `
    <li><a class="icon" href="#/d/about" data-route="#/d/about">${docIcon(null, true)}<span class="icon-label">About me.pdf</span></a></li>
    <li><a class="icon" href="#/d/contact" data-route="#/d/contact">${docIcon(null, true)}<span class="icon-label">Contact.pdf</span></a></li>`;

  /* ---------- windows ---------- */
  const wins = [];        // in the order they were opened
  let z = 10, cascade = 0;

  function front() { return wins.reduce((a, w) => (!a || +w.el.style.zIndex > +a.el.style.zIndex ? w : a), null); }
  function markIcons() {
    const open = new Set(wins.map(w => w.route));
    document.querySelectorAll("[data-route]").forEach(a => a.classList.toggle("is-open", open.has(a.dataset.route)));
  }
  function focusWin(w) {
    w.el.style.zIndex = ++z;
    wins.forEach(x => x.el.classList.toggle("is-front", x === w));
    if (location.hash !== w.route) history.replaceState(null, "", w.route);
    document.title = `${w.title}, Andzile`;
  }

  function place(el, kind) {
    if (small()) return;
    const W = desktop.clientWidth, H = desktop.clientHeight;
    const w = kind === "folder" ? Math.min(680, W - 40) : Math.min(900, W - 40);
    const h = kind === "folder" ? Math.min(470, H - 60) : H - 48;
    const step = (cascade++ % 6) * 28;
    const x = kind === "folder" ? Math.min(W - w - 12, Math.max(12, W * 0.34 - 160) + step) : Math.max(12, (W - w) / 2 + step - 40);
    const y = kind === "folder" ? Math.min(H - h - 12, 70 + step) : 20 + Math.min(step, 40);
    Object.assign(el.style, { width: w + "px", height: h + "px", left: x + "px", top: y + "px" });
  }

  function makeWin({ route, title, kind, toolbar = "", body, onClose }) {
    const el = document.createElement("section");
    el.className = `win win-${kind}`;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", title);
    el.tabIndex = -1;
    el.innerHTML = `
      <div class="titlebar">
        <button class="win-btn win-back" aria-label="Back">‹</button>
        <div class="wintitle"><span>${esc(title)}</span></div>
        <button class="win-btn win-close" aria-label="Close ${esc(title)}">×</button>
      </div>
      ${toolbar ? `<div class="toolbar">${toolbar}</div>` : ""}
      <div class="winbody">${body}</div>`;
    const w = { route, title, el, opener: document.activeElement, onClose };
    place(el, kind);
    layer.appendChild(el);
    wins.push(w);
    el.addEventListener("pointerdown", () => focusWin(w), true);
    $(".win-close", el).addEventListener("click", () => closeWin(w));
    $(".win-back", el).addEventListener("click", () => closeWin(w));
    drag(el, $(".titlebar", el));
    focusWin(w);
    markIcons();
    el.focus({ preventScroll: true });
    return w;
  }

  function closeWin(w, { quiet } = {}) {
    const i = wins.indexOf(w);
    if (i < 0) return;
    wins.splice(i, 1);
    w.el.querySelectorAll("video").forEach(v => { io.unobserve(v); v.pause(); });
    w.el.remove();
    markIcons();
    if (quiet) return;
    const next = front();
    if (next) { focusWin(next); next.el.focus({ preventScroll: true }); }
    else { history.replaceState(null, "", "#/"); document.title = "Andzile, design portfolio"; }
    if (w.opener && document.contains(w.opener) && !next) w.opener.focus();
  }

  function drag(el, handle) {
    let sx, sy, ox, oy, id = null;
    handle.addEventListener("pointerdown", e => {
      if (small() || e.target.closest("button")) return;
      id = e.pointerId; handle.setPointerCapture(id);
      sx = e.clientX; sy = e.clientY; ox = el.offsetLeft; oy = el.offsetTop;
    });
    handle.addEventListener("pointermove", e => {
      if (e.pointerId !== id) return;
      const W = desktop.clientWidth, H = desktop.clientHeight;
      el.style.left = Math.min(W - 80, Math.max(80 - el.offsetWidth, ox + e.clientX - sx)) + "px";
      el.style.top = Math.min(H - 40, Math.max(0, oy + e.clientY - sy)) + "px";
    });
    const end = e => { if (e.pointerId === id) id = null; };
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  }

  /* ---------- video plays only when on screen ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(({ target: v, isIntersecting }) =>
    isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 });
  const watch = root => root.querySelectorAll("video").forEach(v => { v.muted = true; if (!reduce) io.observe(v); });

  /* ---------- folder window ---------- */
  function openFolder(id) {
    const d = folder(id);
    if (!d) return;
    const items = inFolder(id);
    const body = items.length
      ? `<ul class="files">${items.map(p => `<li><a class="file" href="#/d/${p.slug}" data-route="#/d/${p.slug}" data-from="${id}">
          ${docIcon(coverOf(p))}
          <span class="file-name">${esc(fileName(p))}<small>${esc(p.kind)}</small></span></a></li>`).join("")}</ul>`
      : `<div class="folder-empty"><strong>Nothing here yet.</strong>Photo series go in this folder. The first one is on its way.</div>`;
    const w = makeWin({
      route: `#/f/${id}`, title: d.label, kind: "folder",
      toolbar: `<span class="grow">${items.length} ${items.length === 1 ? "item" : "items"}</span>${items.length ? "<span>Tap a file to open it</span>" : ""}`,
      body
    });
    w.el.addEventListener("click", e => {
      const a = e.target.closest("a.file");
      if (!a) return;
      e.preventDefault();
      openRoute(a.dataset.route, { from: a.dataset.from, push: true });
    });
  }

  /* ---------- documents ---------- */
  function pageHTML({ head, foot, inner, cls = "" }) {
    return `<article class="page ${cls}">
      <div class="page-head"><span>${esc(head[0])}</span><span>${esc(head[1])}</span></div>
      ${inner}
      <div class="page-foot"><span>${esc(foot[0])}</span><span>${esc(foot[1])}</span></div>
    </article>`;
  }

  function projectPages(p) {
    // group captions with the item before them, one item per page
    const items = [];
    p.media.forEach(m => m.caption && items.length ? (items[items.length - 1].caption = m.caption) : !m.caption && items.push({ ...m }));
    const coverImg = items[0] && items[0].img ? items.shift() : { img: coverOf(p), alt: p.title };
    const total = items.length + 1;
    const head = [fileName(p), p.disciplines.map(id => folder(id).label).join(", ")];
    const pages = [pageHTML({
      cls: "cover", head, foot: [SITE.fullName, `1 / ${total}`],
      inner: `
        <h1>${esc(p.title)}</h1>
        <p class="kind">${esc(p.kind)}${p.year ? `, ${p.year}` : ""}</p>
        <dl>${p.meta.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
        <div class="body">${p.body.map(t => `<p>${esc(t)}</p>`).join("")}</div>
        ${p.link ? `<a class="doc-link" href="${p.link[1]}" target="_blank" rel="noopener">${esc(p.link[0])}</a>` : ""}
        ${coverImg ? `<figure class="cover-img"><img src="${coverImg.img}" alt="${esc(coverImg.alt || p.title)}"></figure>` : ""}`
    })];
    items.forEach((m, i) => {
      const fig = i + 1;
      const cap = `<figcaption><b>Fig. ${fig}</b> ${esc(m.caption || m.alt || (m.video ? "The ad, as it runs" : ""))}</figcaption>`;
      const inner = m.video
        ? `<figure class="vid"><video src="${m.video}" poster="${m.poster || ""}" controls muted loop playsinline preload="metadata"></video></figure>${cap}`
        : m.row
          ? `<figure class="row">${m.row.map(src => `<img src="${src}" alt="${esc(m.alt || "")}" loading="lazy">`).join("")}</figure>${cap}`
          : `<figure><img src="${m.img}" alt="${esc(m.alt || p.title)}" loading="lazy"></figure>${cap}`;
      pages.push(pageHTML({ head, foot: [SITE.fullName, `${fig + 1} / ${total}`], inner }));
    });
    return { html: pages.join(""), total };
  }

  function openProject(p, from) {
    from = from && p.disciplines.includes(from) ? from : p.disciplines[0];
    const list = inFolder(from), i = list.indexOf(p);
    const prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
    const { html, total } = projectPages(p);
    const w = makeWin({
      route: `#/d/${p.slug}`, title: fileName(p), kind: "doc",
      toolbar: `<span class="grow">${folder(from).label}, ${total} ${total === 1 ? "page" : "pages"}</span>
        ${list.length > 1 ? `<button data-go="${prev.slug}">Previous</button><button data-go="${next.slug}">Next</button>` : ""}`,
      body: `<div class="viewer">${html}</div>`
    });
    w.el.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => {
      closeWin(w, { quiet: true });
      openRoute(`#/d/${b.dataset.go}`, { from }); // swaps in place, no new history entry
    }));
    w.el.querySelectorAll(".page img").forEach(img => img.addEventListener("click", () => openLb(img.currentSrc || img.src, img.alt)));
    watch(w.el);
  }

  function openAbout() {
    const head = ["About me.pdf", "Andzile B. Dlamini"];
    makeWin({
      route: "#/d/about", title: "About me.pdf", kind: "doc",
      body: `<div class="viewer">${pageHTML({ cls: "cover", head, foot: [SITE.fullName, "1 / 1"], inner: `
        <h1>Hi, I'm Andzile.</h1>
        <p class="kind">Designer in Eswatini, open to remote work</p>
        <div class="about-grid">
          <img src="assets/img/me.jpg" alt="Andzile B. Dlamini">
          <div>
            <p class="lead">I turn a busy brief into one clear idea, then check whether it worked.</p>
            <div class="body" style="columns:auto">
              <p>I've worked across almost every corner of design: graphic and motion, UX and product, and the web. Most of my graphic work is ads, social posts and short motion pieces, and I care about what happens after the scroll stops. Does the viewer know what to do next?</p>
              <p>On the product side I design and prototype, then look at the data to see where people pause, what they skip and what they reach for first. I work best next to developers, and I use AI to test ideas sooner so I can spend more time on the parts that need a human eye.</p>
            </div>
          </div>
        </div>
        <h2>Experience</h2>
        <ul class="cv">
          <li>Tini Express, Growth &amp; Marketing Intern <span>2026 to now</span><small>Referral program, sign-in fix, mall display ad, event activations</small></li>
          <li>WordIs Marketing, Graphic &amp; Motion Design Intern <span>2026</span><small>Social posts and motion reels for the agency's own brand</small></li>
          <li>Freelance UX &amp; web designer <span>2025 to 2026</span><small>Ekuphileni clinic app, Sonrize Consultancy website</small></li>
          <li>Cetera Agency, Creative Intern <span>2024</span></li>
          <li>Google UX Design Professional Certificate <span>2025</span></li>
        </ul>
        <h2>Elsewhere</h2>
        <p><a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>, and full UX case studies at <a href="${SITE.caseStudies}" target="_blank" rel="noopener">billydot.com</a>.</p>` })}</div>`
    });
  }

  function openContact() {
    const w = makeWin({
      route: "#/d/contact", title: "Contact.pdf", kind: "doc",
      body: `<div class="viewer">${pageHTML({ head: ["Contact.pdf", "Andzile B. Dlamini"], foot: [SITE.fullName, "1 / 1"], inner: `
        <h1>Got a brief?</h1>
        <p class="kind">Send me a note about the project, even if it's half-formed. I'll reply by email.</p>
        <form action="${SITE.formAction}" method="POST">
          <label>Your name<input name="name" autocomplete="name" required></label>
          <label>Your email<input name="email" type="email" autocomplete="email" required></label>
          <label>What are we making?<textarea name="message" required></textarea></label>
          <button type="submit">Send note</button>
          <p class="form-msg" role="status"></p>
        </form>` })}</div>`
    });
    const form = $("form", w.el), msg = $(".form-msg", w.el);
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const btn = $("button", form);
      btn.disabled = true; msg.textContent = "Sending…";
      try {
        const r = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!r.ok) throw 0;
        form.reset(); msg.textContent = "Note sent. I'll get back to you by email.";
      } catch {
        msg.textContent = "Your note didn't send. Check your connection and try again, or message me on LinkedIn.";
      }
      btn.disabled = false;
    });
  }

  /* ---------- routing: #/f/folder, #/d/document ---------- */
  function openRoute(route, { from, push } = {}) {
    const open = wins.find(w => w.route === route);
    if (open) { focusWin(open); open.el.focus({ preventScroll: true }); return; }
    const [, kind, id] = route.split("/");
    if (push && location.hash !== route) history.pushState(null, "", route);
    if (kind === "f") openFolder(id);
    else if (id === "about") openAbout();
    else if (id === "contact") openContact();
    else if (kind === "d" && project(id)) openProject(project(id), from);
    $("#hint").hidden = true;
  }

  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-route]");
    if (!a || a.closest(".win") || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    if (a.dataset.route === "#/") { [...wins].forEach(w => closeWin(w, { quiet: true })); history.pushState(null, "", "#/"); document.title = "Andzile, design portfolio"; return; }
    openRoute(a.dataset.route, { push: true });
  });

  // browser back/forward: close what was opened after the target, then show it
  addEventListener("popstate", () => {
    const route = location.hash || "#/";
    const idx = wins.findIndex(w => w.route === route);
    if (route === "#/" || route === "#") { [...wins].forEach(w => closeWin(w, { quiet: true })); return; }
    if (idx >= 0) { wins.slice(idx + 1).forEach(w => closeWin(w, { quiet: true })); focusWin(wins[idx]); }
    else openRoute(route);
  });

  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!lb.hidden) return closeLb();
    const f = front(); if (f) closeWin(f);
  });

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg");
  let lbReturn = null;
  function openLb(src, alt) {
    lbReturn = document.activeElement;
    lbImg.src = src; lbImg.alt = alt || "";
    lbImg.classList.remove("tall");
    lbImg.onload = () => lbImg.classList.toggle("tall", lbImg.naturalHeight > lbImg.naturalWidth * 1.8);
    lb.hidden = false; $("#lbClose").focus();
  }
  function closeLb() { lb.hidden = true; lbReturn && lbReturn.focus(); }
  lb.addEventListener("click", closeLb);

  // open whatever the link points at, with its folder underneath on big screens
  const start = location.hash;
  if (start && start !== "#/") {
    const [, kind, id] = start.split("/");
    const p = kind === "d" && project(id);
    if (p && !small()) openRoute(`#/f/${p.disciplines[0]}`);
    openRoute(start, { from: p && p.disciplines[0] });
  }
})();
