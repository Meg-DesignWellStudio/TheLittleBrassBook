/* =========================================================
   The Little Brass Book — shared site behavior
   (header, footer, "pick 3" shortlist, forms, page renderers)
   ========================================================= */
(function () {
  const G = window.NSD;
  const MAX_PICKS = 3;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const params = new URLSearchParams(location.search);
  const byId = (id) => G.designers.find((d) => d.id === id);
  const initials = (name) => name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  const SEAL = `<svg class="seal-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 23V5" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M12 8C9 7.4 7.2 5.4 7.2 2.6 10 2.9 11.8 5 12 8zM12 8c3-.6 4.8-2.6 4.8-5.4C14 2.9 12.2 5 12 8zM12 14c-3-.6-4.8-2.6-4.8-5.4 2.8.3 4.6 2.4 4.8 5.4zM12 14c3-.6 4.8-2.6 4.8-5.4-2.8.3-4.6 2.4-4.8 5.4zM12 20c-3-.6-4.8-2.6-4.8-5.4 2.8.3 4.6 2.4 4.8 5.4zM12 20c3-.6 4.8-2.6 4.8-5.4-2.8.3-4.6 2.4-4.8 5.4z"/></svg>`;
  const SERVICE_FILTERS = ["Interior Design", "House Plans & Permits", "Plans + Interiors (one studio)", "Kitchen & Bath Design", "Landscape Design", "Staging & Styling"];
  const PLANS = "Building Design & Plans";
  // California: only licensed architects may be described with the words architect / architecture / architectural.
  const isArchitect = (d) => d.profession === "Licensed Architect";
  const isLandscapeArchitect = (d) => d.profession === "Landscape Architect";
  const drawsPlans = (d) => d.services.includes(PLANS);
  const hasArchAndInterior = (d) => drawsPlans(d) && d.services.includes("Interior Design");
  const plansLabel = (d) => isArchitect(d) ? "Architecture" : "Building design & plans";
  function matchesService(d, f) {
    if (!f) return true;
    if (f === "Plans + Interiors (one studio)") return hasArchAndInterior(d);
    if (f === "House Plans & Permits") return drawsPlans(d) || d.services.includes("Permits & Plan Check");
    return d.services.includes(f);
  }
  const serviceLabel = (d) => d.services.map((x) => x === PLANS ? plansLabel(d) : x).join(", ") + (hasArchAndInterior(d) ? " (one studio)" : "");
  const DCA_SEARCH = "https://search.dca.ca.gov/";
  const OUTSIDE = G.options.outsideRegion;
  const modes = (d) => d.workModes || ["in-person"];
  const worksRemote = (d) => modes(d).includes("virtual") || modes(d).includes("travel");
  // Does this member serve a region? Outside Northern California = works virtually or travels.
  const servesRegion = (d, r) => !r || (r === OUTSIDE ? worksRemote(d) : d.regions.includes(r));
  const budgetLabel = (n) => (G.options.budgets.find((b) => b.id === n) || {}).label || "";

  /* ---------- Header & footer (edit nav links here) ---------- */
  const NAV = [
    ["index.html", "Home"],
    ["designers.html", "Designers"],
    ["inspiration.html", "Inspiration"],
    ["guide.html", "How It Works"],
    ["builders.html", "Builders & Developers"],
    ["journal.html", "Journal"],
    ["join.html", "For Designers"]
  ];
  const page = location.pathname.split("/").pop() || "index.html";

  function logo(onDark = false) {
    return `<a class="logo" href="index.html" aria-label="The Little Brass Book home">
      <img class="logo-emblem" src="images/emblem${onDark ? "-cream" : ""}.png" alt="" width="405" height="575">
      <span class="logo-text"><small class="pre">The Little</small><span class="main">Brass Book</span><small class="sub">A Curated Design Registry</small></span>
    </a>`;
  }

  function renderSampleNotice() {
    if (!G.sampleContent) return;
    const bar = document.createElement("div");
    bar.className = "sample-notice";
    bar.textContent = "Preview: designers, projects, quotes and articles shown are sample placeholders, not real members.";
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function renderHeader() {
    const el = $("#site-header");
    if (!el) return;
    el.className = "site-header";
    const link = ([href, label]) => `<a href="${href}" class="${page === href ? "active" : ""}">${label}</a>`;
    el.innerHTML = `<div class="container header-inner">
      <nav class="nav left" aria-label="Main">${NAV.slice(0, 4).map(link).join("")}</nav>
      ${logo()}
      <nav class="nav right" aria-label="More">${NAV.slice(4).map(link).join("")}<a class="btn" href="quiz.html">Find Your Match</a></nav>
      <button class="menu-plus" type="button" aria-expanded="false" aria-controls="mega"><span class="plus" aria-hidden="true">+</span> Menu</button>
      <button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
    </div>
    <nav class="mobile-nav" aria-label="Menu">${NAV.map(link).join("")}<a class="btn" href="quiz.html">Find Your Match</a></nav>
    <div class="mega" id="mega" hidden>
      <div class="container mega-inner">
        <div class="mega-col"><h5>Find a designer</h5>
          <a href="quiz.html">Find Your Match <em>the five-minute quiz</em></a>
          <a href="designers.html">The Registry <em>browse &amp; choose your three</em></a>
          <a href="inspiration.html">Inspiration &amp; Idea Book</a>
          <a href="request.html">Start a Project</a></div>
        <div class="mega-col"><h5>Learn</h5>
          <a href="guide.html">How It Works</a>
          <a href="guide.html#who-does-what">Architect, Building Designer or Interior Designer?</a>
          <a href="journal.html">The Journal</a>
          <a href="journal.html#ask">Ask a Designer</a>
          <a href="faq.html">FAQ</a>
          <a href="index.html#founder">Meet the Founder</a></div>
        <div class="mega-col"><h5>For professionals</h5>
          <a href="builders.html">Builders &amp; Developers</a>
          <a href="join.html">Join the Book</a>
          <a href="join.html#membership">Membership</a>
          <a href="newsletter.html">The Weekly Edit</a></div>
        <a class="mega-feature" href="quiz.html"><img src="images/inside-match.jpg" alt=""><span class="mf-k">Rather be matched?</span><span class="mf-t">Three hand-picked designers, <em>in five minutes.</em></span></a>
      </div>
    </div>`;
    const btn = $(".menu-toggle", el), mnav = $(".mobile-nav", el);
    btn.addEventListener("click", () => {
      const open = mnav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    const plus = $(".menu-plus", el), mega = $(".mega", el);
    const setMega = (open) => { mega.hidden = !open; plus.setAttribute("aria-expanded", open); plus.innerHTML = open ? `<span class="plus" aria-hidden="true">×</span> Close` : `<span class="plus" aria-hidden="true">+</span> Menu`; };
    plus.addEventListener("click", () => setMega(mega.hidden));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !mega.hidden) { setMega(false); plus.focus(); } });
    document.addEventListener("click", (e) => { if (!mega.hidden && !el.contains(e.target)) setMega(false); });
  }

  function renderFooter() {
    const el = $("#site-footer");
    if (!el) return;
    el.className = "site-footer";
    el.innerHTML = `<div class="container">
      <div class="footer-grid">
        <div>
          <a href="index.html" class="footer-lockup" aria-label="The Little Brass Book home"><img src="images/lockup-cream.png" alt="The Little Brass Book, a curated design registry" width="885" height="830"></a>
          <p style="margin-top:22px;max-width:300px;font-family:var(--serif);font-style:italic;font-size:1.05rem;color:#E4D3BA">Matchmaking homeowners with Northern California&rsquo;s finest design professionals.</p>
        </div>
        <div>
          <h5>Find a Designer</h5>
          <ul>
            <li><a href="quiz.html">Find Your Match</a></li>
            <li><a href="designers.html">Browse Designers</a></li>
            <li><a href="inspiration.html">Inspiration &amp; Idea Book</a></li>
            <li><a href="guide.html">Working With a Designer</a></li>
            <li><a href="request.html">Start a Project</a></li>
            <li><a href="builders.html">Builders & Developers</a></li>
          </ul>
        </div>
        <div>
          <h5>Community</h5>
          <ul>
            <li><a href="journal.html">The Journal</a></li>
            <li><a href="newsletter.html">Newsletter</a></li>
            <li><a href="join.html">Join as a Designer</a></li>
            <li><a href="faq.html">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h5>The Weekly Edit</h5>
          <p style="margin-bottom:16px">Projects, designer spotlights and local events, every Thursday.</p>
          ${newsletterForm("footer")}
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} The Little Brass Book. All rights reserved.</span>
        <span>San Francisco · Peninsula · East Bay · Marin · Wine Country · Sacramento · Tahoe · Monterey</span>
      </div>
    </div>`;
  }

  // All newsletter forms submit to the Netlify form named "newsletter"
  // (the static copy that Netlify detects lives in newsletter.html).
  function newsletterForm(source) {
    return `<form class="signup js-netlify" name="newsletter" method="POST" data-netlify="true" netlify-honeypot="bot-field" data-success="You're on the list — see you Thursday!">
      <input type="hidden" name="form-name" value="newsletter">
      <input type="hidden" name="source" value="${esc(source)}">
      <p class="hidden-field"><label>Leave blank <input name="bot-field"></label></p>
      <input type="email" name="email" placeholder="Your email" required aria-label="Email address">
      <button class="btn btn-gold" type="submit">Subscribe</button>
    </form>`;
  }

  /* ---------- Shortlist (choose exactly 3) ---------- */
  function getPicks() {
    try { return JSON.parse(localStorage.getItem("nsd-picks") || "[]").filter(byId); } catch (e) { return memPicks; }
  }
  let memPicks = [];
  function setPicks(list) {
    memPicks = list.slice(0, MAX_PICKS);
    try { localStorage.setItem("nsd-picks", JSON.stringify(memPicks)); } catch (e) { /* storage blocked: keep in memory */ }
    refreshPicksUI();
  }
  function togglePick(id) {
    const picks = getPicks();
    if (picks.includes(id)) { setPicks(picks.filter((p) => p !== id)); return; }
    if (picks.length >= MAX_PICKS) { toast("You've chosen your three. Remove one to swap in someone new."); return; }
    setPicks([...picks, id]);
    toast(`${byId(id).name} added to your shortlist`);
  }

  function renderTray() {
    if (!$("#tray")) {
      const t = document.createElement("div");
      t.id = "tray"; t.className = "tray"; t.setAttribute("role", "region"); t.setAttribute("aria-label", "Your designer shortlist");
      document.body.appendChild(t);
    }
    const tray = $("#tray");
    const picks = getPicks();
    const onRequestPage = page === "request.html";
    tray.classList.toggle("show", picks.length > 0 && !onRequestPage);
    tray.innerHTML = `<span class="tray-label">Your picks ${picks.length}/${MAX_PICKS}</span>
      <div class="tray-picks">${picks.map((id) => `<span class="tray-pick">${esc(byId(id).name)}<button data-remove="${id}" aria-label="Remove ${esc(byId(id).name)}">×</button></span>`).join("")}</div>
      ${picks.length >= MAX_PICKS ? `<a class="btn btn-gold" href="request.html">Contact my three →</a>` : `<span class="tray-need">Choose ${MAX_PICKS - picks.length} more</span>`}`;
    $$("[data-remove]", tray).forEach((b) => b.addEventListener("click", () => togglePick(b.dataset.remove)));
  }

  function refreshPicksUI() {
    const picks = getPicks();
    $$(".select-btn").forEach((b) => {
      const on = picks.includes(b.dataset.id);
      b.classList.toggle("selected", on);
      b.textContent = on ? "✓ Selected" : "Select";
      b.setAttribute("aria-pressed", on);
    });
    renderTray();
    if (page === "request.html") renderPicked();
  }

  let toastTimer;
  function toast(msg) {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Building blocks ---------- */
  function photo(item, label, cls = "") {
    if (!item.photo && item.room && G.roomArt) return `<div class="photo art ${cls}">${G.roomArt(item, "after")}</div>`;
    // Member photos carry their initials, floating softly in front of the image.
    if (item.photo) return `<div class="photo ${cls}${item.studio ? " has-mono" : ""}"><img src="${esc(item.photo)}" alt="${esc(label)}" loading="lazy">${item.studio ? `<span class="mono" aria-hidden="true">${esc(initials(label))}</span>` : ""}</div>`;
    return `<div class="photo ph ${cls}" style="--ph:${esc(item.ph || "")}" data-initials="${esc(cls.includes("room") ? "" : initials(label))}" role="img" aria-label="${esc(label)}"></div>`;
  }

  function designerCard(d, extra = {}) {
    const badge = extra.match ? `<span class="match-pct">${extra.match}% match</span>` : (d.featured && extra.showFeatured ? `<span class="featured-badge">Featured Member</span>` : "");
    return `<article class="designer-card">
      <a href="designer.html?id=${d.id}" style="position:relative;display:block" aria-label="View ${esc(d.name)}'s profile">${badge}${photo(d, d.name)}</a>
      <div class="body">
        <div class="studio">${esc(d.studio)} · ${esc(d.city)}</div>
        <h3><a href="designer.html?id=${d.id}" style="text-decoration:none">${esc(d.name)}</a></h3>
        <div class="specialty">${esc(d.specialty)}</div>
        ${isArchitect(d) || isLandscapeArchitect(d) ? `<div class="arch-tag">${esc(d.profession)}${hasArchAndInterior(d) ? " · Plans + interiors" : ""}</div>` : drawsPlans(d) ? `<div class="arch-tag">${esc(d.profession || "Designer")} · Plans &amp; permits${hasArchAndInterior(d) ? " + interiors" : ""}</div>` : ""}
        <div class="seal-line" title="Vetted for experience, licensing, insurance and references">${SEAL} Brass Book Vetted</div>
        <div class="tags">${[...d.styles.slice(0, 2), ...d.regions.slice(0, 2)].map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="card-actions">
          <a class="btn btn-outline" href="designer.html?id=${d.id}">Profile</a>
          <button class="btn select-btn" data-id="${d.id}" type="button">Select</button>
        </div>
      </div>
    </article>`;
  }

  function bindSelectButtons(root = document) {
    $$(".select-btn", root).forEach((b) => {
      if (b.dataset.bound) return;
      b.dataset.bound = "1";
      b.addEventListener("click", () => togglePick(b.dataset.id));
    });
    refreshPicksUI();
  }

  function fillSelect(sel, items, placeholder, extra = []) {
    if (!sel) return;
    sel.innerHTML = `<option value="">${placeholder}</option>` + items.map((i) => `<option>${esc(i)}</option>`).join("")
      + extra.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("");
  }
  // Extra style choices for people who don't have one look in mind.
  const STYLE_EXTRAS = [["open", "Open-minded"], ["unsure", "I don't know yet"]];
  const VERSATILE = 4; // designers working in this many styles or more count as versatile
  function styleNote(style) {
    if (style === "open") return `<p class="notice style-note">Open-minded: showing versatile designers who work across ${VERSATILE} or more styles.</p>`;
    if (style === "unsure") return `<p class="notice style-note">Not sure yet? That's completely normal. Try the <a href="quiz.html">Style Swipe in the match quiz</a>: love or pass on real rooms and we'll find your style for you.</p>`;
    return "";
  }

  /* ---------- Netlify forms (AJAX submit, works with Netlify Forms) ---------- */
  function encode(form) { return new URLSearchParams(new FormData(form)).toString(); }
  function bindForms() {
    $$("form.js-netlify").forEach((form) => {
      if (form.dataset.bound) return;
      form.dataset.bound = "1";
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (form.dataset.validate === "picks" && getPicks().length < MAX_PICKS) {
          const n = getPicks().length;
          toast(`Please choose three designers before sending. You have ${n} so far.`);
          return;
        }
        const btn = $("button[type=submit]", form);
        const original = btn ? btn.textContent : "";
        if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
        const done = () => {
          if (form.dataset.redirect) { location.href = form.dataset.redirect; return; }
          form.innerHTML = `<p class="notice" style="width:100%">${esc(form.dataset.success || "Thank you!")}</p>`;
        };
        // Opened straight from your computer (not deployed yet): skip sending, show the result.
        let framed = false;
        try { framed = window.self !== window.top; } catch (e2) { framed = true; }
        if (location.protocol === "file:" || framed) { toast("Preview only: forms send once the site is live on Netlify."); setTimeout(done, 900); return; }
        try {
          const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: encode(form) });
          if (!res.ok) throw new Error(res.status);
          done();
        } catch (err) {
          if (btn) { btn.disabled = false; btn.textContent = original; }
          toast("Sorry, that didn't send. Please try again in a moment.");
        }
      });
    });
  }

  /* =========================================================
     Page renderers
     ========================================================= */

  // Home hero: optional photo (NSD.heroPhoto) and an optional star field.
  function initStarfield() {
    const hero = $("#hero");
    if (G.heroPhoto && hero) { hero.classList.add("has-photo"); hero.style.setProperty("--hero-photo", `url("${new URL(G.heroPhoto, location.href).href}")`); }
    const f = $("#starfield");
    if (!f) return;
    let seed = 7;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    f.innerHTML = Array.from({ length: 150 }, () => {
      const big = rnd() > 0.93;
      return `<i style="left:${(rnd() * 100).toFixed(2)}%;top:${(rnd() * 100).toFixed(2)}%;--s:${big ? 3 : (1 + rnd() * 1.4).toFixed(1)}px;--o:${(big ? 0.75 : 0.18 + rnd() * 0.4).toFixed(2)};--d:${(2.5 + rnd() * 5).toFixed(1)}s"></i>`;
    }).join("");
  }

  function initHome() {
    initStarfield();
    const featured = $("#featured-designers");
    if (featured) {
      // Designers Showcase: every member gets a turn. The showcase moves to the next three
      // members each week (by week of the year), cycling through the whole registry.
      const week = Math.floor((Date.now() - Date.UTC(2026, 0, 5)) / (7 * 864e5));
      const order = G.designers.slice().sort((a, b) => a.id.localeCompare(b.id));
      const start = ((week * 3) % order.length + order.length) % order.length;
      const picks = [0, 1, 2].map((i) => order[(start + i) % order.length]);
      featured.innerHTML = picks.map((d) => designerCard(d)).join("");
    }
    const quotes = $("#home-quotes");
    if (quotes) {
      quotes.innerHTML = G.designers.filter((d) => d.featured && d.quote).slice(0, 3).map((d) => `<figure class="quote">
        <blockquote>“${esc(d.quote.text)}”</blockquote>
        <cite>${esc(d.quote.by)} · on ${esc(d.name)}</cite></figure>`).join("");
      if (G.sampleContent) quotes.insertAdjacentHTML("afterend", `<p class="center" style="margin-top:24px;font-size:.85rem;color:var(--muted)">Sample quotes for layout only. Replace with real client testimonials before launch.</p>`);
    }
    const inspo = $("#home-inspo");
    if (inspo) { inspo.innerHTML = allProjects().filter((p) => p.beforeAfter).slice(0, 4).map((p) => projectTile(p)).join(""); bindSaveButtons(inspo); }
    const posts = $("#home-posts");
    if (posts) posts.innerHTML = G.posts.slice(0, 3).map(postCard).join("");
    const count = $("#designer-count");
    if (count) count.textContent = G.designers.length;
  }

  function initDesigners() {
    const grid = $("#designer-grid");
    if (!grid) return;
    fillSelect($("#f-region"), [...G.options.regions, OUTSIDE], "All regions");
    fillSelect($("#f-style"), G.options.styles, "All styles", STYLE_EXTRAS);
    fillSelect($("#f-pro"), G.options.professions, "All professionals");
    fillSelect($("#f-project"), G.options.projects, "All project types");
    fillSelect($("#f-client"), G.options.clients, "Everyone");
    fillSelect($("#f-service"), SERVICE_FILTERS, "All services");
    // Allow links like designers.html?client=Builders or ?region=Marin
    [["service", "#f-service"], ["pro", "#f-pro"], ["region", "#f-region"], ["style", "#f-style"], ["project", "#f-project"], ["client", "#f-client"], ["q", "#f-search"]].forEach(([k, s]) => {
      if (params.get(k) && $(s)) $(s).value = params.get(k);
    });

    function apply() {
      const q = $("#f-search").value.trim().toLowerCase();
      const service = $("#f-service").value, pro = $("#f-pro") ? $("#f-pro").value : "", region = $("#f-region").value, style = $("#f-style").value, project = $("#f-project").value, client = $("#f-client").value;
      const list = G.designers.filter((d) => {
        const hay = [d.name, d.studio, d.city, d.specialty, d.tagline, d.profession, serviceLabel(d), drawsPlans(d) ? "blueprints plans permits floor plans" : "", ...(d.permitCities || []), ...d.styles, ...d.regions, ...d.projects].join(" ").toLowerCase();
        return (!q || hay.includes(q)) && matchesService(d, service) && (!pro || d.profession === pro) && servesRegion(d, region) && (!style || style === "unsure" || (style === "open" ? d.styles.length >= VERSATILE : d.styles.includes(style))) &&
          (!project || d.projects.includes(project)) && (!client || d.clients.includes(client));
      }).sort((a, b) => (style === "open" ? b.styles.length - a.styles.length : 0) || (b.featured - a.featured));
      grid.innerHTML = styleNote(style) + (list.length ? list.map((d) => designerCard(d, { showFeatured: true })).join("")
        : `<div class="empty-state"><h3>No designers match those filters yet.</h3><p style="margin-top:10px">Try removing a filter, or <a href="quiz.html">take the quiz</a> for suggestions.</p></div>`);
      $("#result-count").textContent = `Showing ${list.length} of ${G.designers.length} designers`;
      bindSelectButtons(grid);
    }
    $$(".filters input, .filters select").forEach((el) => el.addEventListener("input", apply));
    $("#f-reset").addEventListener("click", () => { $$(".filters input, .filters select").forEach((el) => (el.value = "")); apply(); });
    apply();
  }

  function initProfile() {
    const root = $("#profile");
    if (!root) return;
    const d = byId(params.get("id")) || G.designers[0];
    document.title = `${d.name} — ${d.studio} | The Little Brass Book`;
    const posts = G.posts.filter((p) => p.author === d.id);
    root.innerHTML = `
      <section class="section">
        <div class="container profile-top">
          <div style="position:relative">${d.featured ? `<span class="featured-badge">Featured Member</span>` : ""}${photo(d, d.name)}</div>
          <div>
            <a class="text-link" href="designers.html">← All designers</a>
            <span class="eyebrow" style="margin-top:34px">${esc(d.studio)} · ${esc(d.city)}</span>
            <h1 style="font-size:clamp(2.6rem,5vw,4rem);margin-bottom:12px">${esc(d.name)}</h1>
            <p class="specialty" style="font-family:var(--serif);font-style:italic;color:var(--gold-deep);font-size:1.5rem;margin-bottom:22px">${esc(d.tagline)}</p>
            <p class="lede">${esc(d.bio)}</p>
            <dl class="profile-meta">
              <div><dt>Professional</dt><dd>${esc(d.profession || "Designer")}</dd></div>
              ${d.licenseNo ? `<div><dt>License</dt><dd>${esc(d.licenseNo)} · <a href="${DCA_SEARCH}" target="_blank" rel="noopener">Verify</a></dd></div>` : ""}
              <div><dt>Specialty</dt><dd>${esc(d.specialty)}</dd></div>
              <div><dt>Services</dt><dd>${esc(serviceLabel(d))}</dd></div>
              <div><dt>Experience</dt><dd>${d.years} years</dd></div>
              <div><dt>Areas served</dt><dd>${d.regions.map(esc).join(", ")}</dd></div>
              <div><dt>Works with clients</dt><dd>${modes(d).map((x) => esc(G.options.workModes[x] || x)).join(" · ")}</dd></div>
              <div><dt>Styles</dt><dd>${d.styles.map(esc).join(", ")}</dd></div>
              <div><dt>Projects</dt><dd>${d.projects.map(esc).join(", ")}</dd></div>
              <div><dt>Works with</dt><dd>${d.clients.map(esc).join(", ")}</dd></div>
              <div><dt>Typical budgets from</dt><dd>${esc(budgetLabel(d.minBudget))}</dd></div>
              ${d.fees ? `<div><dt>How they charge</dt><dd>${esc(d.fees)}</dd></div>` : ""}
              ${d.permitCities && d.permitCities.length ? `<div><dt>Recent permits in</dt><dd>${d.permitCities.map(esc).join(", ")}</dd></div>` : ""}
              ${d.consultants ? `<div><dt>Engineers &amp; consultants</dt><dd>${esc(d.consultants)}</dd></div>` : ""}
              <div><dt>Usually responds</dt><dd>${esc(d.responds)}</dd></div>
              <div><dt>Working style</dt><dd>${esc(PERSONA.involvement[d.involvement[0]])}</dd></div>
              <div><dt>Personality</dt><dd>${esc(PERSONA.vibe[d.vibe])}</dd></div>
            </dl>
            <div class="btn-row" style="margin-top:0">
              <button class="btn btn-gold select-btn" data-id="${d.id}" type="button">Select</button>
              <a class="btn btn-outline" href="${esc(d.website)}" target="_blank" rel="noopener">Visit website</a>
            </div>
            <div class="seal-box">
              <div class="seal-badge" aria-hidden="true">${SEAL}<span>Vetted</span></div>
              <div><strong>Brass Book Vetted</strong><span>${isArchitect(d) || isLandscapeArchitect(d) ? "State license verified. " : ""}Portfolio, experience, business license, insurance${drawsPlans(d) ? " (including professional liability)" : ""} and references reviewed. Instagram ${esc(d.instagram)}</span></div>
            </div>
          </div>
        </div>
      </section>
      ${d.phases && d.phases.length ? `<section class="section-sm" style="padding-top:0"><div class="container"><div class="section-head" style="margin-bottom:28px"><span class="eyebrow">How ${esc(d.name.split(" ")[0])} works</span><h2>From first meeting to <em>finished</em></h2></div>
        <ol class="phases">${d.phases.map((ph, i) => `<li><span>${String(i + 1).padStart(2, "0")}</span>${esc(ph)}</li>`).join("")}</ol></div></section>` : ""}
      ${d.prompts && d.prompts.length ? `<section class="section-sm" style="padding-top:0"><div class="container"><div class="section-head"><span class="eyebrow">Get to know ${esc(d.name.split(" ")[0])}</span><h2>In <em>their</em> own words</h2></div>
        <div class="prompts">${d.prompts.map((p) => `<div class="prompt"><div class="q">${esc(p.q)}</div><div class="a">${esc(p.a)}</div></div>`).join("")}</div></div></section>` : ""}
      <section class="section bg-sand">
        <div class="container">
          <div class="section-head"><span class="eyebrow">Selected work</span><h2>Recent projects</h2></div>
          <div class="portfolio">${d.portfolio.map((p) => projectTile({ ...p, designer: d, key: projectKey(d, p) }, false)).join("")}</div>
          ${d.quote ? `<figure class="quote" style="margin-top:48px;max-width:760px"><blockquote>“${esc(d.quote.text)}”</blockquote><cite>${esc(d.quote.by)}</cite></figure>` : ""}
        </div>
      </section>
      ${posts.length ? `<section class="section"><div class="container"><div class="section-head"><span class="eyebrow">From the Journal</span><h2>Written by ${esc(d.name.split(" ")[0])}</h2></div><div class="grid-3">${posts.map(postCard).join("")}</div></div></section>` : ""}`;
    bindSelectButtons(root);
    bindSaveButtons(root);
  }

  function renderPicked() {
    const box = $("#picked-list");
    if (!box) return;
    const picks = getPicks();
    const slots = [];
    picks.forEach((id) => {
      const d = byId(id);
      slots.push(`<div class="picked">${photo(d, d.name)}<div><strong>${esc(d.name)}</strong><span>${esc(d.studio)} · ${esc(d.specialty)}</span></div><button type="button" data-unpick="${id}">Remove</button></div>`);
    });
    for (let i = picks.length; i < MAX_PICKS; i++) {
      slots.push(`<a class="picked empty" href="designers.html">+ Add a designer (${i + 1} of 3)</a>`);
    }
    box.innerHTML = slots.join("");
    $$("[data-unpick]", box).forEach((b) => b.addEventListener("click", () => togglePick(b.dataset.unpick)));
    const hidden = $("#designers-field");
    if (hidden) hidden.value = picks.map((id) => `${byId(id).name} (${byId(id).studio})`).join("; ");
    const ideaField = $("#ideas-field");
    if (ideaField) {
      const saved = allProjects().filter((p) => getIdeas().includes(p.key));
      ideaField.value = saved.map((p) => `${p.title} by ${p.designer.name}`).join("; ");
      const note = $("#ideas-note");
      if (note) { note.hidden = !saved.length; note.innerHTML = `♥ Your Idea Book (${saved.length} saved project${saved.length === 1 ? "" : "s"}) will be included with your request.`; }
    }
  }

  function initRequest() {
    if (!$("#picked-list")) return;
    fillSelect($("#r-region"), [...G.options.regions, OUTSIDE], "Select a region");
    fillSelect($("#r-project"), G.options.projects, "Select a project type");
    fillSelect($("#r-budget"), G.options.budgets.map((b) => b.label), "Select a range");
    fillSelect($("#r-stage"), G.options.stages.map((s) => s.label), "Select a stage");
    renderPicked();
  }

  /* ---------- Quiz ---------- */
  const STYLE_SWATCHES = {
    "Modern": "linear-gradient(135deg,#E8E4E1 50%,#36322F 50%)",
    "Warm Minimal": "linear-gradient(160deg,#ECE7E0,#C0AE98)",
    "Transitional": "linear-gradient(160deg,#E7E2DE,#9A9088)",
    "Traditional": "linear-gradient(160deg,#E1D7CE,#605146)",
    "Coastal": "linear-gradient(160deg,#F0EEEC,#A69586)",
    "Eclectic": "linear-gradient(120deg,#B29582,#B89F8A 40%,#756354)",
    "Mediterranean": "linear-gradient(160deg,#E1D7CD,#8D7866)",
    "Modern Farmhouse": "linear-gradient(160deg,#F3EFEB,#796A57)"
  };
  const QUESTIONS = [
    { part: "Your project", key: "client", title: "First, who are you?", options: [
      ["Homeowners", "A homeowner", "Remodeling, building or furnishing my home"],
      ["Builders", "A builder or contractor", "I need a design partner for my projects"],
      ["Developers", "A developer", "Multifamily, spec homes or communities"]] },
    { part: "Your project", key: "project", title: "What kind of project is it?", options: G.options.projects.map((p) => [p, p, ""]) },
    { part: "Your project", key: "region", title: "Where is the project?", options: [...G.options.regions.map((r) => [r, r, ""]), [OUTSIDE, OUTSIDE, "Anywhere else in California, the U.S. or abroad"]] },
    { part: "Your project", key: "mode", title: "How would you like to work with your designer?", options: [
      ["in-person", "In person", "Site visits and meetings at my home"],
      ["virtual", "Virtually", "Video calls, e-design and shared boards are perfect"],
      ["travel", "In person, and I'll fly them out", "I'm happy to cover travel for the right designer"],
      ["either", "Open to either", "Whatever works best for the project"]] },
    { part: "Your project", key: "service", title: "What kind of help do you need most?", options: [
      ["interior", "Interior design", "Layouts, finishes, furnishings: the whole interior picture"],
      ["plans", "House plans & permits", "Floor plans, elevations and permit drawings for a remodel, addition, ADU or new home"],
      ["architect", "A licensed architect", "For larger or more complex homes, or if you'd simply prefer an architect"],
      ["both", "Plans + interiors together", "One studio from first sketch to final finishes"],
      ["kitchen-bath", "Kitchen & bath", "The hardest-working rooms, planned perfectly"],
      ["landscape", "Outdoor & landscape", "Gardens, terraces and outdoor rooms"],
      ["staging", "Staging & styling", "Getting a home or model unit ready to show"],
      ["notsure", "Not sure who I need", "We'll match you with studios that cover several services"]] },
    { part: "Your project", key: "stage", title: "Where are you in the process?", options: G.options.stages.map((s) => [s.id, s.label, s.sub]) },
    { part: "Your project", key: "budget", title: "What's your realistic total budget, including construction?", options: G.options.budgets.map((b) => [String(b.id), b.label, ""]) },
    { part: "Your style", key: "style", swipe: true, title: "Swipe through these rooms. Love the ones that feel like home.", options: [] },
    { part: "Your personality", key: "involvement", title: "How involved do you want to be?", options: [
      ["hands-on", "Right there with them", "I want to be part of every choice, from tile to throw pillows"],
      ["guided", "Guide me", "Show me a clear direction and I'll weigh in on the big decisions"],
      ["hands-off", "Take it from here", "Handle it all. I'd love to walk into a finished home"]] },
    { part: "Your personality", key: "communication", title: "How do you like to stay in touch?", options: [
      ["frequent", "Often and casually", "Quick texts and calls as things come up"],
      ["milestones", "At key moments", "Check in when there's something real to decide or see"],
      ["detailed", "Organized and in writing", "Clear schedules, written updates and budgets I can review"]] },
    { part: "Your personality", key: "decisions", title: "When it comes to choices, you…", options: [
      ["decisive", "Like a short list", "Show me your top one or two picks and I'll decide fast"],
      ["explorer", "Love to explore", "I want to see lots of options before I land"]] },
    { part: "Your personality", key: "vibe", title: "Which designer personality clicks with you?", options: [
      ["calm", "Calm & organized", "A steady hand who keeps everything on track"],
      ["creative", "Bold & creative", "Someone who'll push me somewhere unexpected"],
      ["warm", "Warm & personal", "Someone who feels like a friend with great taste"],
      ["efficient", "Straight-talking & efficient", "Clear answers, no fluff, gets it done"]] }
  ];

  const PERSONA = {
    involvement: { "hands-on": "Highly collaborative", "guided": "Guides you through decisions", "hands-off": "Full-service, turnkey" },
    communication: { "frequent": "frequent, casual check-ins", "milestones": "updates at key milestones", "detailed": "detailed written updates" },
    decisions: { "decisive": "curated short lists", "explorer": "lots of options to explore" },
    vibe: { "calm": "Calm & organized", "creative": "Bold & creative", "warm": "Warm & personal", "efficient": "Straight-talking & efficient" }
  };

  // Compatibility score across four dimensions: project fit, style, working style, personality.
  function scoreDesigner(d, a) {
    const reasons = [];
    let proj = 0, sty = 0, work = 0, pers = 0;
    const PROJ_MAX = 16, STY_MAX = 3, WORK_MAX = 6, PERS_MAX = 3;
    if (d.clients.includes(a.client)) proj += 3;
    if (d.projects.includes(a.project)) { proj += 3; reasons.push(`Does ${a.project.toLowerCase()} projects`); }
    if (a.region === OUTSIDE) {
      // Projects beyond Northern California: the member must work virtually or travel.
      if (a.mode === "virtual" && modes(d).includes("virtual")) { proj += 3; reasons.push("Works virtually, wherever you are"); }
      else if ((a.mode === "travel" || a.mode === "in-person") && modes(d).includes("travel")) { proj += 3; reasons.push("Travels for projects beyond the Bay Area"); }
      else if (a.mode === "either" && worksRemote(d)) { proj += 3; reasons.push(modes(d).includes("travel") ? "Travels or works virtually" : "Works virtually, wherever you are"); }
      else proj -= 3;
    } else if (d.regions.includes(a.region)) {
      proj += 3; reasons.push(`Works in ${a.region}`);
      if (a.mode === "virtual" && modes(d).includes("virtual")) reasons.push("Happy to work virtually");
    } else if ((a.mode === "virtual" && modes(d).includes("virtual")) || (a.mode === "travel" && modes(d).includes("travel"))) {
      proj += 2; reasons.push(a.mode === "virtual" ? "Works virtually" : "Travels for projects");
    }
    const want = { interior: "Interior Design", plans: PLANS, "kitchen-bath": "Kitchen & Bath Design", landscape: "Landscape Design", staging: "Staging & Styling" }[a.service];
    if (a.service === "both") {
      if (hasArchAndInterior(d)) { proj += 3; reasons.push("Plans and interiors under one roof"); }
      else if (drawsPlans(d) || d.services.includes("Interior Design")) proj += 1;
    } else if (a.service === "architect") {
      if (isArchitect(d)) { proj += 3; reasons.push("Licensed California architect"); }
      else if (!drawsPlans(d)) proj -= 2;
    } else if (a.service === "notsure") {
      if (d.services.length >= 2) { proj += 3; reasons.push("Covers several services, great when you're not sure yet"); } else proj += 1;
    } else if (want && d.services.includes(want)) {
      proj += 3;
      if (a.service === "plans") reasons.push(isArchitect(d) ? "Licensed architect who draws full permit sets" : "Draws plans & permit sets");
    } else proj -= 2;
    // Where they are in the process: does this member handle that phase?
    const ph = (d.phases || []).join(" ").toLowerCase();
    const stageFit = { idea: ph.includes("feasibility") || ph.includes("concept"), "need-plans": ph.includes("construction documents") || ph.includes("schematic"),
      "have-plans": ph.includes("permitting") || d.services.includes("Interior Design") || d.services.includes("Kitchen & Bath Design"),
      building: ph.includes("construction administration") || ph.includes("install") || d.services.includes("Interior Design") }[a.stage];
    if (stageFit) { proj += 2; if (a.stage === "idea" && ph.includes("feasibility")) reasons.push("Helps with feasibility & zoning"); if (a.stage === "have-plans" && ph.includes("permitting")) reasons.push("Takes plans through permits"); }
    const budget = Number(a.budget);
    if (d.minBudget <= budget) proj += 2; else proj -= 2 * (d.minBudget - budget);
    const loved = a.styles && a.styles.length ? a.styles : (a.style ? [a.style] : []);
    const shared = d.styles.filter((s) => loved.includes(s));
    if (!loved.length && a.styleMode === "open") {
      sty = d.styles.length >= VERSATILE ? 3 : 2;
      if (d.styles.length >= VERSATILE) reasons.push(`Versatile across ${d.styles.length} styles, great for an open mind`);
    } else if (!loved.length) sty = 2;
    else if (shared.length) { sty = loved.includes(d.styles[0]) ? 3 : 2; reasons.push(`Known for ${shared[0].toLowerCase()} style you loved`); }
    if (d.involvement.includes(a.involvement)) { work += d.involvement[0] === a.involvement ? 3 : 2; reasons.push(`${PERSONA.involvement[a.involvement]}, just like you want`); }
    if (d.communication.includes(a.communication)) { work += 2; reasons.push(`Prefers ${PERSONA.communication[a.communication]}`); }
    if (d.decisions.includes(a.decisions)) work += 1;
    if (d.vibe === a.vibe) { pers += 3; reasons.push(`${PERSONA.vibe[a.vibe]} personality`); }
    else if ((a.vibe === "warm" && d.vibe === "calm") || (a.vibe === "calm" && d.vibe === "warm")) pers += 1.5;
    const clamp = (n, m) => Math.max(0, Math.min(100, Math.round((n / m) * 100)));
    const total = proj + sty + work + pers, max = PROJ_MAX + STY_MAX + WORK_MAX + PERS_MAX;
    return {
      s: Math.max(0, Math.min(99, Math.round((total / max) * 100))),
      reasons: reasons.slice(0, 5),
      dims: [["Project fit", clamp(proj, PROJ_MAX)], ["Style", clamp(sty, STY_MAX)], ["Working style", clamp(work, WORK_MAX)], ["Personality", clamp(pers, PERS_MAX)]]
    };
  }

  // Style Swipe: one card per style, shown with a real project in that style when there is one.
  function swipeDeck() {
    const projects = allProjects();
    return G.options.styles.map((s) => {
      const p = projects.find((x) => x.style === s && x.photo) || projects.find((x) => x.style === s);
      return { style: s, project: p || null };
    });
  }

  function initQuiz() {
    const root = $("#quiz");
    if (!root) return;
    const answers = {};
    let step = 0;

    function show() {
      if (step >= QUESTIONS.length) return results();
      const q = QUESTIONS[step];
      if (q.swipe) return showSwipe(q);
      root.innerHTML = `<div class="quiz-wrap">
        <div class="progress"><span style="width:${(step / QUESTIONS.length) * 100}%"></span></div>
        <div class="q-count">${esc(q.part)} · Question ${step + 1} of ${QUESTIONS.length}</div>
        <h2 class="q-title">${esc(q.title)}</h2>
        <div class="options ${q.styles ? "styles" : ""}">
          ${q.options.map(([val, label, sub]) => `<button type="button" class="option ${answers[q.key] === val ? "chosen" : ""}" data-val="${esc(val)}">
            ${q.styles ? `<div class="swatch" style="background:${STYLE_SWATCHES[val]}"></div>` : ""}
            <strong>${esc(label)}</strong>${sub ? `<span>${esc(sub)}</span>` : ""}</button>`).join("")}
        </div>
        <div class="quiz-nav">${step > 0 ? `<button class="back" type="button">← Back</button>` : "<span></span>"}<span></span></div>
      </div>`;
      $$(".option", root).forEach((b) => b.addEventListener("click", () => { answers[q.key] = b.dataset.val; step++; show(); window.scrollTo({ top: root.offsetTop - 120, behavior: "smooth" }); }));
      const back = $(".back", root);
      if (back) back.addEventListener("click", () => { step--; show(); });
    }

    function showSwipe(q) {
      const deck = swipeDeck();
      const loved = [];
      delete answers.styleMode;
      let i = 0;
      function card() {
        const c = deck[i];
        const img = c.project ? photo(c.project, c.project.title, "room") : `<div class="swatch-big" style="background:${STYLE_SWATCHES[c.style]}"></div>`;
        return `<div class="swipe-card" id="swipe-card">${img}<div class="cap"><strong>${esc(c.style)}</strong>${c.project ? `<span>${esc(c.project.title)} · by ${esc(c.project.designer.name)}</span>` : ""}</div></div>`;
      }
      function draw() {
        if (i >= deck.length) {
          answers.styles = loved.slice();
          answers.style = loved[0] || null;
          if (!loved.length && !answers.styleMode) answers.styleMode = "unsure";
          step++; return show();
        }
        root.innerHTML = `<div class="quiz-wrap">
          <div class="progress"><span style="width:${(step / QUESTIONS.length) * 100}%"></span></div>
          <div class="q-count">${esc(q.part)} · Question ${step + 1} of ${QUESTIONS.length}</div>
          <h2 class="q-title">${esc(q.title)}</h2>
          <div class="swipe">
            ${card()}
            <div class="swipe-actions">
              <button class="swipe-btn" type="button" data-act="pass" aria-label="Not for me">✕</button>
              <button class="swipe-btn love" type="button" data-act="love" aria-label="Love it">♥</button>
            </div>
            <div class="swipe-meta">${i + 1} of ${deck.length} · ${loved.length} loved · Rooms you love are saved to your Idea Book</div>
            ${loved.length ? `<button class="swipe-skip" type="button" data-act="done">I've seen enough</button>` : ""}
            <div class="swipe-alt"><span>Not sure about style?</span>
              <button class="btn btn-outline" type="button" data-act="open">I'm open-minded</button>
              <button class="btn btn-outline" type="button" data-act="unsure">I don't know yet</button></div>
          </div>
          <div class="quiz-nav"><button class="back" type="button">← Back</button><span></span></div>
        </div>`;
        const act = (kind) => {
          if (kind === "done") { i = deck.length; return draw(); }
          if (kind === "open" || kind === "unsure") { answers.styleMode = kind; i = deck.length; return draw(); }
          const c = deck[i];
          if (kind === "love") {
            loved.push(c.style);
            if (c.project) { const ideas = getIdeas(); if (!ideas.includes(c.project.key)) setIdeas([...ideas, c.project.key]); }
          }
          const el = $("#swipe-card", root);
          el.classList.add(kind === "love" ? "out-right" : "out-left");
          setTimeout(() => { i++; draw(); }, 260);
        };
        $$("[data-act]", root).forEach((b) => b.addEventListener("click", () => act(b.dataset.act)));
        $(".back", root).addEventListener("click", () => { step--; show(); });
        document.onkeydown = (e) => {
          if (!$("#swipe-card", root)) return (document.onkeydown = null);
          if (e.key === "ArrowRight") act("love");
          if (e.key === "ArrowLeft") act("pass");
        };
      }
      draw();
    }

    function profileChips() {
      const chips = [
        ["Project", `${answers.project} · ${answers.region}`],
        ["Working", { "in-person": "In person", virtual: "Virtually", travel: "In person, will fly designer out", either: "Open to in person or virtual" }[answers.mode] || ""],
        ["Stage", (G.options.stages.find((s) => s.id === answers.stage) || {}).label || ""],
        ["Budget", budgetLabel(Number(answers.budget))],
        ["Style", answers.styles && answers.styles.length ? `Loves ${answers.styles.join(", ")}` : answers.styleMode === "open" ? "Open-minded" : "Doesn't know yet, wants help finding it"],
        ["Involvement", PERSONA.involvement[answers.involvement]],
        ["Updates", PERSONA.communication[answers.communication]],
        ["Decisions", PERSONA.decisions[answers.decisions]],
        ["Clicks with", PERSONA.vibe[answers.vibe]]
      ];
      return `<div class="my-profile"><span class="eyebrow" style="margin-bottom:6px">Your design profile</span><h3>This is what your designers will see</h3>
        <div class="chips">${chips.map(([k, v]) => `<span class="chip">${esc(k)}: <b>${esc(v)}</b></span>`).join("")}</div></div>`;
    }

    function matchCard(d, m) {
      return `<div class="match-wrap">${designerCard(d, { match: m.s })}
        <div class="why"><span class="eyebrow" style="margin-bottom:8px">Why you match</span><ul>${m.reasons.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
        <div class="breakdown" aria-label="Match breakdown">${m.dims.map(([k, v]) => `<div class="row"><span>${esc(k)}</span><div class="bar"><span style="width:${v}%"></span></div><span class="pct">${v}%</span></div>`).join("")}</div></div></div>`;
    }

    function results() {
      const ranked = G.designers.map((d) => ({ d, m: scoreDesigner(d, answers) })).sort((a, b) => b.m.s - a.m.s);
      const top = ranked.slice(0, 3);
      const more = ranked.slice(3, 6);
      root.innerHTML = `<div class="progress"><span style="width:100%"></span></div>
        <div class="center section-head">
          <span class="eyebrow">Your matches from the Book</span>
          <h2>Three designers you'll click with</h2>
          <p class="lede">Matched on your ${esc(answers.project.toLowerCase())} in ${esc(answers.region)}, ${answers.styles && answers.styles.length ? `the ${esc(answers.styles.slice(0, 2).join(" and ").toLowerCase())} rooms you loved` : answers.styleMode === "open" ? "your open mind on style" : "designers who love helping clients discover their style"}, and how you like to work. Send all three one short form. Each designer reviews your profile and says yes before reaching out, so every reply is a mutual match.</p>
          <div class="btn-row" style="justify-content:center">
            <button class="btn btn-gold" id="send-matches" type="button">Contact these 3 designers →</button>
            <button class="btn btn-outline" id="retake" type="button">Retake the quiz</button>
          </div>
        </div>
        ${["plans", "architect", "both", "notsure"].includes(answers.service) || ["New Build", "Multi-Unit & Development", "Addition or ADU", "Plans & Permits"].includes(answers.project) ? `<p class="notice" style="max-width:860px;margin:0 auto 24px">Good to know: in California, a building designer can draw plans for most wood-frame homes up to two stories plus a basement. Taller or more complex buildings, larger multifamily and non-wood-frame structures need a licensed architect or engineer, and your city can ask for an engineer's stamp on structural work. <a href="guide.html#who-does-what">Who does what</a></p>` : ""}
        ${profileChips()}
        <div class="grid-3">${top.map(({ d, m }) => matchCard(d, m)).join("")}</div>
        ${more.length ? `<div style="margin-top:72px"><h3 style="margin-bottom:24px">Also worth a look</h3><div class="grid-3">${more.map(({ d, m }) => designerCard(d, { match: m.s })).join("")}</div></div>` : ""}`;
      bindSelectButtons(root);
      try { localStorage.setItem("nsd-profile", JSON.stringify(answers)); } catch (e) { /* optional */ }
      $("#send-matches").addEventListener("click", () => {
        setPicks(top.map((t) => t.d.id));
        const svcLabel = { interior: "Interior design", plans: "House plans & permits", architect: "A licensed architect", both: "Plans + interiors together", notsure: "Not sure who I need", "kitchen-bath": "Kitchen & bath design", landscape: "Landscape design", staging: "Staging & styling" }[answers.service];
        const qs = new URLSearchParams({ service: svcLabel, region: answers.region, project: answers.project, budget: budgetLabel(Number(answers.budget)), stage: (G.options.stages.find((s) => s.id === answers.stage) || {}).label || "", mode: answers.mode || "", from: "quiz",
          profile: [PERSONA.involvement[answers.involvement], PERSONA.communication[answers.communication], PERSONA.decisions[answers.decisions], PERSONA.vibe[answers.vibe], answers.styles && answers.styles.length ? `Loves ${answers.styles.join(", ")}` : answers.styleMode === "open" ? "Open-minded on style" : "Doesn't know their style yet"].join("; ") });
        location.href = `request.html?${qs}`;
      });
      $("#retake").addEventListener("click", () => { step = 0; Object.keys(answers).forEach((k) => delete answers[k]); show(); });
    }
    show();
  }

  /* ---------- Inspiration & Idea Book ---------- */
  const projectKey = (d, p) => `${d.id}::${p.title}`;
  function allProjects() {
    return G.designers.flatMap((d) => d.portfolio.map((p) => ({ ...p, designer: d, key: projectKey(d, p) })));
  }
  function getIdeas() {
    try { return JSON.parse(localStorage.getItem("nsd-ideas") || "[]"); } catch (e) { return memIdeas; }
  }
  let memIdeas = [];
  function setIdeas(list) {
    memIdeas = list;
    try { localStorage.setItem("nsd-ideas", JSON.stringify(list)); } catch (e) { /* memory only */ }
    $$(".save-btn").forEach((b) => {
      const on = list.includes(b.dataset.key);
      b.classList.toggle("saved", on);
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", on ? "Remove from Idea Book" : "Save to Idea Book");
    });
    $$(".idea-count").forEach((el) => (el.textContent = list.length));
    if (page === "inspiration.html" && window.__drawInspiration) window.__drawInspiration();
  }
  function toggleIdea(key) {
    const list = getIdeas();
    if (list.includes(key)) { setIdeas(list.filter((k) => k !== key)); toast("Removed from your Idea Book"); }
    else { setIdeas([...list, key]); toast("Saved to your Idea Book"); }
  }
  function projectTile(p, showDesigner = true) {
    const saved = getIdeas().includes(p.key);
    const img = p.beforeAfter
      ? `<div class="ba">${p.before ? `<div class="photo square"><img src="${esc(p.before)}" alt="Before: ${esc(p.title)}" loading="lazy"></div>` : (G.roomArt ? `<div class="photo art square before">${G.roomArt(p, "before")}</div>` : `<div class="photo ph square before" role="img" aria-label="Before"></div>`)}${photo(p, p.title, "room square")}<span class="ba-label b">Before</span><span class="ba-label a">After</span></div>`
      : photo(p, p.title, "room square");
    return `<figure class="project-tile">
      <div class="tile-img">${img}<button type="button" class="save-btn ${saved ? "saved" : ""}" data-key="${esc(p.key)}" aria-pressed="${saved}" aria-label="${saved ? "Remove from Idea Book" : "Save to Idea Book"}">♥</button></div>
      <figcaption>
        <strong>${esc(p.title)}</strong>
        <span>${esc(p.room)} · ${esc(p.style)}${showDesigner ? ` · by <a href="designer.html?id=${p.designer.id}">${esc(p.designer.name)}</a>` : ""}</span>
      </figcaption>
    </figure>`;
  }
  function bindSaveButtons(root = document) {
    $$(".save-btn", root).forEach((b) => {
      if (b.dataset.bound) return;
      b.dataset.bound = "1";
      b.addEventListener("click", (e) => { e.preventDefault(); toggleIdea(b.dataset.key); });
    });
  }

  function initInspiration() {
    const grid = $("#inspo-grid");
    if (!grid) return;
    fillSelect($("#i-room"), G.options.rooms, "All rooms");
    fillSelect($("#i-style"), G.options.styles, "All styles", STYLE_EXTRAS);
    let view = params.get("view") === "ideabook" ? "saved" : "all";
    function draw() {
      const room = $("#i-room").value, style = $("#i-style").value, ba = $("#i-ba").checked;
      const ideas = getIdeas();
      let list = allProjects();
      if (view === "saved") list = list.filter((p) => ideas.includes(p.key));
      list = list.filter((p) => (!room || p.room === room) && (!style || style === "open" || style === "unsure" || p.style === style) && (!ba || p.beforeAfter));
      $$(".view-tab").forEach((t) => t.classList.toggle("on", t.dataset.view === view));
      grid.innerHTML = (view === "all" ? styleNote(style) : "") + (list.length ? list.map((p) => projectTile(p)).join("")
        : `<div class="empty-state">${view === "saved" ? `<h3>Your Idea Book is empty</h3><p style="margin-top:10px">Tap the ♥ on any project to save it here. Your saved ideas are sent along with your project form.</p>` : `<h3>No projects match those filters.</h3>`}</div>`);
      bindSaveButtons(grid);
      const designersInBook = [...new Set(allProjects().filter((p) => ideas.includes(p.key)).map((p) => p.designer.id))];
      const bar = $("#ideabook-bar");
      bar.hidden = !(view === "saved" && designersInBook.length);
      if (!bar.hidden) {
        bar.innerHTML = `<p>Your saved projects are by <strong>${designersInBook.map((id) => esc(byId(id).name)).join(", ")}</strong>.</p>
          <button class="btn btn-gold" type="button" id="pick-from-book">Select ${designersInBook.length > 3 ? "the first 3" : designersInBook.length === 1 ? "this designer" : "these designers"} →</button>`;
        $("#pick-from-book").addEventListener("click", () => { setPicks(designersInBook.slice(0, 3)); location.href = "request.html"; });
      }
    }
    window.__drawInspiration = draw;
    $$(".view-tab").forEach((t) => t.addEventListener("click", () => { view = t.dataset.view; draw(); }));
    ["#i-room", "#i-style", "#i-ba"].forEach((s) => $(s).addEventListener("input", draw));
    draw();
  }

  /* ---------- Journal ---------- */
  function postCard(p, lead = false) {
    const a = byId(p.author);
    return `<a class="post-card ${lead === true ? "lead" : ""}" href="post.html?id=${p.id}">
      ${photo(p, p.title, "wide room")}
      <div>
        <div class="cat">${esc(p.category)}</div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.excerpt)}</p>
        ${a ? `<div class="byline">${photo(a, a.name)}<span>By ${esc(a.name)} · ${esc(p.readTime)}</span></div>` : ""}
      </div>
    </a>`;
  }

  function initJournal() {
    const grid = $("#journal-grid");
    if (!grid) return;
    const cats = ["All", ...new Set(G.posts.map((p) => p.category))];
    let current = params.get("category") || "All";
    function draw() {
      $("#journal-chips").innerHTML = cats.map((c) => `<button type="button" class="chip ${c === current ? "on" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
      $$(".chip").forEach((b) => b.addEventListener("click", () => { current = b.dataset.cat; draw(); }));
      const list = G.posts.filter((p) => current === "All" || p.category === current);
      const [first, ...rest] = list;
      $("#journal-lead").innerHTML = first ? postCard(first, true) : "";
      grid.innerHTML = rest.map((p) => postCard(p)).join("");
    }
    draw();
  }

  function initPost() {
    const root = $("#post");
    if (!root) return;
    const p = G.posts.find((x) => x.id === params.get("id")) || G.posts[0];
    const a = byId(p.author);
    document.title = `${p.title} | The Journal — The Little Brass Book`;
    const body = p.body.map((b) => {
      if (typeof b === "string") return `<p>${esc(b)}</p>`;
      if (b.h) return `<h2>${esc(b.h)}</h2>`;
      if (b.list) return `<ul>${b.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>`;
      return "";
    }).join("");
    const related = G.posts.filter((x) => x.id !== p.id).slice(0, 3);
    root.innerHTML = `
      <section class="page-hero"><div class="narrow">
        <a class="text-link" href="journal.html">← The Journal</a>
        <span class="eyebrow" style="margin-top:30px">${esc(p.category)} · ${esc(p.date)} · ${esc(p.readTime)}</span>
        <h1>${esc(p.title)}</h1>
        ${a ? `<div class="byline" style="margin-top:10px">${photo(a, a.name)}<span>By <a href="designer.html?id=${a.id}">${esc(a.name)}</a>, ${esc(a.studio)}</span></div>` : ""}
      </div></section>
      <section class="section-sm"><div class="container">${photo(p, p.title, "wide room")}</div></section>
      <article class="narrow article" style="padding-bottom:40px">${body}
        ${a ? `<div class="author-box">${photo(a, a.name)}<div>
          <span class="eyebrow" style="margin-bottom:6px">About the author</span>
          <h3 style="margin-bottom:6px">${esc(a.name)}</h3>
          <p style="font-size:.98rem;margin-bottom:16px">${esc(a.tagline)} ${esc(a.specialty)} serving ${a.regions.slice(0, 3).map(esc).join(", ")}.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" href="designer.html?id=${a.id}">Work with ${esc(a.name.split(" ")[0])}</a><button class="btn btn-outline select-btn" data-id="${a.id}" type="button">Select</button></div>
        </div></div>` : ""}
      </article>
      <section class="section bg-sand"><div class="container">
        <div class="section-head"><span class="eyebrow">Keep reading</span><h2>More from the Journal</h2></div>
        <div class="grid-3">${related.map((r) => postCard(r)).join("")}</div>
      </div></section>`;
    bindSelectButtons(root);
  }

  function initNewsletter() {
    const list = $("#issues");
    if (!list) return;
    list.innerHTML = G.newsletters.map((n) => `<div class="issue">
      <span class="no">No. ${n.no}</span>
      <div><h4>${esc(n.title)}</h4><p>${esc(n.date)} · ${esc(n.summary)}</p></div>
      ${n.link ? `<a class="text-link" href="${esc(n.link)}" target="_blank" rel="noopener">Read issue</a>` : `<span class="text-link" style="border-color:var(--linen);color:var(--muted)">Archive</span>`}
    </div>`).join("");
  }

  function initFeaturedStrip() {
    const el = $("#builder-designers");
    if (!el) return;
    el.innerHTML = G.designers.filter((d) => d.clients.includes("Developers") || d.clients.includes("Builders")).slice(0, 3).map((d) => designerCard(d)).join("");
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderSampleNotice();
    renderHeader();
    renderFooter();
    initHome();
    initDesigners();
    initProfile();
    initRequest();
    initQuiz();
    initInspiration();
    bindSaveButtons();
    setIdeas(getIdeas());
    initJournal();
    initPost();
    initNewsletter();
    initFeaturedStrip();
    bindSelectButtons();
    bindForms();
    // Prefill request form when arriving from the quiz
    if (page === "request.html") {
      if (params.get("service")) $$('input[name="services_needed"]').forEach((r) => { if (r.value === params.get("service")) r.checked = true; });
      [["region", "#r-region"], ["project", "#r-project"], ["budget", "#r-budget"], ["stage", "#r-stage"]].forEach(([k, s]) => {
        if (params.get(k) && $(s)) $(s).value = params.get(k);
      });
      if (params.get("mode")) $$('input[name="work_mode"]').forEach((r) => { if (r.value === params.get("mode")) r.checked = true; });
      if (params.get("from") === "quiz" && $("#quiz-note")) $("#quiz-note").hidden = false;
      if (params.get("profile") && $("#profile-field")) $("#profile-field").value = params.get("profile");
    }
  });
})();
