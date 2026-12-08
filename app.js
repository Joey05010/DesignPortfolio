(() => {
  const { SITE, PROJECTS, DISCIPLINES } = window;
  const $ = (s, el = document) => el.querySelector(s);
  const main = $("#main");
  const mark = $("#mark");
  const body = document.body;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };

  const discLabel = id => (DISCIPLINES.find(d => d.id === id) || {}).label || id;
  const count = id => id === "all" ? PROJECTS.length : PROJECTS.filter(p => p.disciplines.includes(id)).length;

  // links that live in the static shell
  ["#drawerLinkedin", "#footLinkedin"].forEach(s => $(s).href = SITE.linkedin);
  $("#drawerCases").href = SITE.caseStudies;
  $("#drawerCats").innerHTML = DISCIPLINES.map(d =>
    `<li><a href="#/work/${d.id}" data-cat="${d.id}">${esc(d.label)}<sup>${count(d.id) || "soon"}</sup></a></li>`
  ).join("");

  /* ---------- drawer ---------- */
  const menuBtn = $("#menuBtn"), drawer = $("#drawer"), scrim = $("#scrim");
  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open);
    $(".menu-word").textContent = open ? "Close" : "Menu";
    drawer.setAttribute("aria-hidden", !open);
    drawer.inert = !open;
    scrim.hidden = !open;
    if (open) drawer.querySelector("a").focus();
  }
  drawer.inert = true;
  menuBtn.addEventListener("click", () => setMenu(!body.classList.contains("menu-open")));
  scrim.addEventListener("click", () => setMenu(false));
  drawer.addEventListener("click", e => { if (e.target.closest("a[href^='#']")) setMenu(false); });

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg");
  let lbReturn = null;
  function openLb(src, alt) {
    lbReturn = document.activeElement;
    lbImg.src = src; lbImg.alt = alt || "";
    lbImg.classList.remove("tall");
    lbImg.onload = () => lbImg.classList.toggle("tall", lbImg.naturalHeight > lbImg.naturalWidth * 1.8);
    lb.hidden = false; body.style.overflow = "hidden";
    $("#lbClose").focus();
  }
  function closeLb() { lb.hidden = true; body.style.overflow = ""; lbReturn && lbReturn.focus(); }
  lb.addEventListener("click", closeLb);
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!lb.hidden) closeLb();
    else if (body.classList.contains("menu-open")) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- video: play only what's on screen ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) v.play().catch(() => {}); else v.pause();
    });
  }, { threshold: 0.25 });
  function watchVideos(root) {
    root.querySelectorAll("video[data-auto]").forEach(v => {
      v.muted = true;
      if (!reduce) io.observe(v);
    });
  }

  /* ---------- grid density ---------- */
  const mobile = () => innerWidth < 760;
  const densities = () => mobile() ? [1, 2, 3] : [2, 4, 6];
  function getCols() {
    const saved = +store.get(mobile() ? "cols-m" : "cols-d");
    return densities().includes(saved) ? saved : (mobile() ? 2 : 4);
  }
  const viewIcon = n => {
    const w = 16, gap = 1.5, cw = (w - gap * (n - 1)) / n;
    return `<svg viewBox="0 0 16 12" aria-hidden="true">${Array.from({ length: n }, (_, i) =>
      `<rect x="${i * (cw + gap)}" y="0" width="${cw}" height="12" fill="currentColor"/>`).join("")}</svg>`;
  };

  /* ---------- tiles ---------- */
  function tiles(list) {
    return list.flatMap(p => p.tiles.map(t => ({ p, t })));
  }
  function tileHTML({ p, t }) {
    const pos = t.focus ? ` style="object-position:${t.focus}"` : "";
    const media = t.video && !reduce
      ? `<video data-auto src="${t.video}" poster="${t.cover}" muted loop playsinline preload="none"${pos}></video>`
      : `<img src="${t.cover}" alt="" loading="lazy"${pos}>` +
        (t.hover ? `<img class="alt" src="${t.hover}" alt="" loading="lazy">` : "");
    const sub = t.label || p.kind;
    return `<a class="tile" href="#/p/${p.slug}">
      <div class="tile-media">${media}</div>
      <div class="tile-cap"><div><b>${esc(p.title)}</b><br><span>${esc(sub)}</span></div><em>${p.disciplines.map(discLabel).join(", ")}</em></div>
    </a>`;
  }

  function gridSection(cat) {
    const list = cat === "all" ? PROJECTS : PROJECTS.filter(p => p.disciplines.includes(cat));
    const cols = getCols();
    const items = list.length
      ? tiles(list).map(tileHTML).join("")
      : `<div class="empty"><h2>Photography is on its way.</h2>
          <p>The first photo series goes up here soon. Until then, the rest of the work is one tap away.</p>
          <p><a href="#/work/all">See all work</a></p></div>`;
    return `
      <div class="bar">
        <div class="filters" role="group" aria-label="Filter by discipline">
          ${DISCIPLINES.map(d => `<button data-cat="${d.id}" aria-pressed="${d.id === cat}">${esc(d.label)}<sup>${count(d.id) || ""}</sup></button>`).join("")}
        </div>
        <div class="view" role="group" aria-label="Grid size">
          ${densities().map(n => `<button data-cols="${n}" aria-pressed="${n === cols}" aria-label="${n} per row">${viewIcon(n)}</button>`).join("")}
        </div>
      </div>
      <div class="grid" data-cols="${cols}" style="--cols:${cols}">${items}</div>`;
  }

  function wireGrid(root) {
    root.querySelectorAll(".filters button").forEach(b =>
      b.addEventListener("click", () => {
        const target = `#/work/${b.dataset.cat}`;
        if (location.hash !== target) location.hash = target;
      }));
    root.querySelectorAll(".view button").forEach(b =>
      b.addEventListener("click", () => {
        const n = +b.dataset.cols, grid = $(".grid", root);
        grid.style.setProperty("--cols", n); grid.dataset.cols = n;
        store.set(mobile() ? "cols-m" : "cols-d", n);
        root.querySelectorAll(".view button").forEach(x => x.setAttribute("aria-pressed", x === b));
      }));
    watchVideos(root);
  }

  /* ---------- pages ---------- */
  function home() {
    const h = SITE.hero;
    main.innerHTML = `
      <div class="hero-wrap">
        <section class="hero" aria-label="Recent motion work">
          ${h.map(x => {
            const p = PROJECTS.find(p => p.slug === x.slug);
            return `<a href="#/p/${x.slug}" aria-label="${esc(p ? p.title : x.slug)}">${reduce
              ? `<img src="${x.poster}" alt="">`
              : `<video data-auto src="${x.video}" poster="${x.poster}" muted loop playsinline autoplay></video>`}</a>`;
          }).join("")}
        </section>
        <div class="hero-dots" aria-hidden="true">${h.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
        <p class="hero-note"><strong>Andzile B. Dlamini</strong> designs ads, motion, apps and websites from Eswatini. Everything I make, in one place.</p>
        <a class="hero-scroll ui" href="#work">See the work</a>
      </div>
      <section id="work" aria-label="All work">${gridSection("all")}</section>`;
    wireGrid(main);
    const hero = $(".hero"), dots = [...document.querySelectorAll(".hero-dots i")];
    hero.addEventListener("scroll", () => {
      const i = Math.round(hero.scrollLeft / hero.clientWidth);
      dots.forEach((d, j) => d.classList.toggle("on", i === j));
    }, { passive: true });
    $(".hero-scroll").addEventListener("click", e => {
      e.preventDefault();
      $("#work").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
  }

  const catIntro = {
    all: "Graphic design, motion, UX and web work, newest first.",
    graphic: "Ads, campaign stills and social posts.",
    motion: "Short motion pieces for screens, stories and reels.",
    ux: "Product flows I designed, prototyped and measured.",
    web: "Sites I designed and built.",
    photography: "Photo series, coming soon."
  };
  function work(cat) {
    if (!DISCIPLINES.some(d => d.id === cat)) cat = "all";
    main.innerHTML = `
      <header class="cat-head"><h1>${esc(discLabel(cat))}</h1><p>${esc(catIntro[cat] || "")}</p></header>
      <section aria-label="${esc(discLabel(cat))}">${gridSection(cat)}</section>`;
    wireGrid(main);
  }

  function mediaHTML(m, p) {
    if (m.video) return `<figure class="vid"><video data-auto src="${m.video}" poster="${m.poster || ""}" controls muted loop playsinline preload="metadata"></video></figure>`;
    if (m.row) return `<figure class="row">${m.row.map(src => `<img src="${src}" alt="${esc(m.alt || "")}" loading="lazy">`).join("")}</figure>`;
    if (m.caption) return `<figcaption class="cap">${esc(m.caption)}</figcaption>`;
    return `<figure><img src="${m.img}" alt="${esc(m.alt || p.title)}" loading="lazy"></figure>`;
  }

  function project(slug) {
    const i = PROJECTS.findIndex(p => p.slug === slug);
    if (i < 0) return work("all");
    const p = PROJECTS[i];
    const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    const more = [1, 2, 3, 4].map(k => PROJECTS[(i + k) % PROJECTS.length]).map(q => ({ p: q, t: q.tiles[0] }));
    document.title = `${p.title}, Andzile`;
    main.innerHTML = `
      <article class="proj">
        <div class="proj-media">${p.media.map(m => mediaHTML(m, p)).join("")}</div>
        <aside class="proj-info"><div class="stick">
          <a class="back" href="#/work/all">Back to all work</a>
          <h1>${esc(p.title)}</h1>
          <p class="proj-kind">${esc(p.kind)}${p.year ? `, ${p.year}` : ""}</p>
          <dl>${[["Discipline", p.disciplines.map(discLabel).join(", ")], ...p.meta]
            .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
          <div class="body">${p.body.map(t => `<p>${esc(t)}</p>`).join("")}</div>
          ${p.link ? `<a class="proj-link" href="${p.link[1]}" target="_blank" rel="noopener">${esc(p.link[0])}</a>` : ""}
          <nav class="proj-pager" aria-label="Other projects">
            <a href="#/p/${prev.slug}">Previous: ${esc(prev.title)}</a>
            <a href="#/p/${next.slug}">Next: ${esc(next.title)}</a>
          </nav>
        </div></aside>
      </article>
      <section class="more" aria-label="More work"><h2>More work</h2>
        <div class="grid">${more.map(tileHTML).join("")}</div>
      </section>`;
    main.querySelectorAll(".proj-media img").forEach(img =>
      img.addEventListener("click", () => openLb(img.currentSrc || img.src, img.alt)));
    watchVideos(main);
  }

  function about(section) {
    main.innerHTML = `
      <section class="about">
        <div class="about-photo"><img src="assets/img/me.jpg" alt="Andzile B. Dlamini"></div>
        <div>
          <h1>I turn a busy brief into one clear idea, then check whether it worked.</h1>
          <div class="lead">
            <p>I'm Andzile, a designer in Eswatini. I've worked across almost every corner of design: graphic and motion, UX and product, and the web. Most of my graphic work is ads, social posts and short motion pieces, and I care about what happens after the scroll stops. Does the viewer know what to do next?</p>
            <p>On the product side I design and prototype, then look at the data to see where people pause, what they skip and what they reach for first. I work best next to developers, and I use AI to test ideas sooner so I can spend more time on the parts that need a human eye.</p>
          </div>

          <h2>What I do</h2>
          <ul class="does">${DISCIPLINES.filter(d => d.id !== "all").map(d =>
            `<li><a href="#/work/${d.id}">${esc(d.label)}</a></li>`).join("")}</ul>

          <h2>Experience</h2>
          <ul class="cv">
            <li>Tini Express, Growth & Marketing Intern <span>2026 to now</span><small>Referral program, sign-in fix, mall display ad, event activations</small></li>
            <li>WordIs Marketing, Graphic & Motion Design Intern <span>2026</span><small>Social posts and motion reels for the agency's own brand</small></li>
            <li>Freelance UX & web designer <span>2025 to 2026</span><small>Ekuphileni clinic app, Sonrize Consultancy website</small></li>
            <li>Cetera Agency, Creative Intern <span>2024</span></li>
            <li>Google UX Design Professional Certificate <span>2025</span></li>
          </ul>
        </div>

        <div class="contact" id="contact">
          <div>
            <h2>Got a brief?</h2>
            <p class="sub">Send me a note about the project, even if it's half-formed. I'll reply by email. You can also find me on <a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>.</p>
          </div>
          <form id="form" action="${SITE.formAction}" method="POST">
            <label>Your name<input name="name" autocomplete="name" required></label>
            <label>Your email<input name="email" type="email" autocomplete="email" required></label>
            <label>What are we making?<textarea name="message" required></textarea></label>
            <button type="submit">Send note</button>
            <p class="form-msg" id="formMsg" role="status"></p>
          </form>
        </div>
      </section>`;
    const form = $("#form"), msg = $("#formMsg");
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const btn = form.querySelector("button");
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
    if (section === "contact") requestAnimationFrame(() => $("#contact").scrollIntoView());
  }

  /* ---------- the wordmark ---------- */
  let big = 0, markW100 = 0;
  function measureMark() {
    mark.style.setProperty("--big", "100px");
    mark.style.transform = "none";
    markW100 = mark.getBoundingClientRect().width;
    mark.style.transform = "";
    const gut = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gut"));
    big = 100 * (innerWidth - gut * 2) / markW100;
    mark.style.setProperty("--big", big + "px");
    // the giant mark sits on its own white band above the hero videos
    document.documentElement.style.setProperty("--mark-h", Math.round(big * 0.8 + 18) + "px");
  }
  function updateMark() {
    if (!body.classList.contains("is-home")) return;
    const head = 64, small = mobile() ? 30 : 40;
    const s1 = small / big;
    const p = reduce ? (scrollY > 10 ? 1 : 0) : Math.min(1, Math.max(0, scrollY / (big * 0.8 + 18)));
    const ease = 1 - (1 - p) * (1 - p); // finishes shrinking as the videos reach the header
    const s = 1 + (s1 - 1) * ease;
    const gut = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gut"));
    const xEnd = innerWidth / 2 - gut - (markW100 * small / 100) / 2;
    const yStart = head + 10, yEnd = mobile() ? 18 : 14;
    mark.style.setProperty("--s", s);
    mark.style.transform = `translate(${xEnd * ease}px, ${yStart + (yEnd - yStart) * ease}px) scale(${s})`;
      }
  addEventListener("scroll", updateMark, { passive: true });
  addEventListener("resize", () => { measureMark(); updateMark(); });

  /* ---------- router ---------- */
  const scrollMemo = {};
  let current = "";
  function route() {
    const hash = location.hash || "#/";
    if (hash === "#work") return;
    scrollMemo[current] = scrollY;
    const [, page = "", arg = ""] = hash.replace(/^#\/?/, "#/").split("/");
    setMenu(false);
    body.classList.toggle("is-home", page === "");
    document.title = "Andzile, design portfolio";
    mark.style.transform = "";
    
    if (page === "") home();
    else if (page === "work") work(arg || "all");
    else if (page === "p") project(arg);
    else if (page === "about") about(arg);
    else home();

    const navKey = page === "about" ? (arg === "contact" ? "contact" : "about") : page === "work" || page === "p" ? "work" : "";
    document.querySelectorAll("[data-nav]").forEach(a => a.dataset.nav === navKey ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    document.querySelectorAll("#drawerCats a").forEach(a =>
      page === "work" && a.dataset.cat === (arg || "all") ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));

    const prevKey = current;
    current = hash;
    if (!(page === "about" && arg === "contact")) {
      const y = scrollMemo[hash];
      // keep the bar in place when switching filters on the work page
      const sameWork = page === "work" && prevKey.startsWith("#/work");
      scrollTo(0, y != null && !sameWork ? y : 0);
    }
    if (body.classList.contains("is-home")) { measureMark(); updateMark(); }
    if (prevKey) main.focus({ preventScroll: true });
  }
  addEventListener("hashchange", route);

  document.fonts && document.fonts.ready.then(() => { measureMark(); updateMark(); });
  measureMark();
  route();
})();
