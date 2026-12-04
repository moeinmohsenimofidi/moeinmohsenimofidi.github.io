(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (href, text) => `<a href="${esc(href)}" target="_blank" rel="noopener">${text}</a>`;

  const ICONS = {
    github: '<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.2 4.1 18.2 4.4 18.2 4.4c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/>',
    linkedin: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>',
    group: '<path d="M12 2 1 7l11 5 9-4.1V15h2V7L12 2zM5 13.2V17c0 1.7 3.1 3 7 3s7-1.3 7-3v-3.8l-7 3.2-7-3.2z"/>',
    scholar: '<path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.8 3.9A9 9 0 0 1 12 10a9 9 0 0 1 7.2 3.4L24 9.5 12 0z"/>',
    orcid: '<path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM8.1 17.5H6.6V7.1h1.5v10.4zM7.4 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm10.4 6.3c0 3-1.9 5.2-5.3 5.2H9.6V7.1h2.9c3.5 0 5.3 2.3 5.3 5.2zm-1.6 0c0-2-1.2-3.8-4-3.8h-1.2v7.6h1.2c2.8 0 4-2 4-3.8z"/>',
    dblp: '<path d="M3.075.002c-.096.013-.154.092-.094.31L4.97 7.73 3.1 8.6s-.56.26-.4.85l2.45 9.159s.16.59.72.33l6.169-2.869 1.3-.61s.52-.24.42-.79l-.01-.06-1.13-4.22-.658-2.45-.672-2.49v-.04s-.16-.59-.84-1L3.5.141s-.265-.16-.425-.139zM18.324 5.03a.724.724 0 0 0-.193.06l-5.602 2.6.862 3.2 1.09 4.08.01.06c.05.47-.411.79-.411.79l-1.88.87.5 1.89.04.1c.07.17.28.6.81.91l6.95 4.269s.68.41.52-.17l-1.981-7.4 1.861-.86s.56-.26.4-.85L18.85 5.42s-.116-.452-.526-.39z"/>', // dblp logo, from svgrepo.com/svg/330271
    email: '<path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm10 8.5L2.5 6.5v1.8l9.5 6 9.5-6V6.5L12 12.5z"/>',
  };
  const LABELS = { github: "GitHub", linkedin: "LinkedIn", group: "SE@UHD group page", scholar: "Google Scholar", dblp: "dblp", orcid: "ORCID", email: "Email" };

  // ---------- Header / hero ----------
  document.title = S.name;
  $("name").textContent = S.name;
  $("role").textContent = S.role;
  $("group").innerHTML = `${ext(S.group.url, esc(S.group.name))}<br><span class="supervisor">Supervisor: ${esc(S.group.head)}</span>`;
  $("avatar").src = "logos/photo.jpg?v=2";
  $("bio").innerHTML = S.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("pf-btns").innerHTML = `<a class="pill" href="#theses"><span class="dot" aria-hidden="true"></span>THESES</a>` + ext(S.group.url, "SE@UHD").replace("<a ", '<a class="pill" ');
  $("avatar").alt = S.name;
  $("social").innerHTML = Object.entries(S.links).filter(([, u]) => u)
    .map(([k, u]) => `<a href="${esc(u)}" ${u.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'} aria-label="${LABELS[k]}" title="${LABELS[k]}"><svg viewBox="0 0 24 24">${ICONS[k]}</svg></a>`).join("");

  const PIN = '<svg class="pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
  $("contact").innerHTML = S.contact.map((c) => `<dt${c.icon ? ` title="${esc(c.key)}"` : ""}>${c.icon === "pin" ? PIN + `<span class="sr-only">${esc(c.key)}</span>` : esc(c.key)}</dt><dd>${c.href
    ? `<a href="${esc(c.href)}" ${c.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(c.value)}</a>`
    : esc(c.value)}</dd>`).join("");

  $("colophon").innerHTML = S.colophon.map(([k, v, u]) => `<dt>${esc(k)}</dt><dd>${u ? ext(u, esc(v)) : esc(v)}</dd>`).join("");
  $("c-year").textContent = new Date().getFullYear();
  $("c-name").textContent = S.name;

  // ---------- Research diagram (README) ----------
  const fileBox = (y, name) => `<g class="d-file" transform="translate(40 ${y})"><rect class="d-side" x="4" y="5" width="150" height="30" rx="6"/><rect width="150" height="30" rx="6"/><path class="d-ic" d="M11 8h6l4 4v11h-10z M17 8v4h4"/><text x="30" y="20">${name}</text></g>`;
  // Paths from each file to the agent; dots travel along them.
  const FLOWS = [42, 90, 138, 186].map((y, i) => `M190 ${y} C 232 ${y}, 240 ${122 + i * 4}, 280 ${122 + i * 4}`);
  const pulse = (d, i, dur = 2.4) => `<circle class="d-pulse" r="3"><animateMotion dur="${dur}s" begin="${(i * 0.6).toFixed(1)}s" repeatCount="indefinite" path="${d}"/></circle>`;
  const DIAGRAM = `
    <figure class="diagram">
      <svg viewBox="0 0 660 256" role="img" aria-labelledby="dg-t">
        <title id="dg-t">Instruction files such as AGENTS.md, CLAUDE.md, SKILL.md, settings and other configuration mechanisms feed into a coding agent, which changes the code. The files can drift from the code and contradict each other.</title>
        <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-head"/></marker><pattern id="dg-grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1" class="d-grid"/></pattern></defs>
        <rect class="d-floor" x="2" y="2" width="656" height="252" rx="12" fill="url(#dg-grid)"/>
        ${fileBox(27, "AGENTS.md")}${fileBox(75, "CLAUDE.md")}${fileBox(123, "SKILL.md")}${fileBox(171, "settings.json")}
        <g class="d-more" aria-label="and other configuration mechanisms"><circle cx="115" cy="218" r="2.2"/><circle cx="115" cy="227" r="2.2"/><circle cx="115" cy="236" r="2.2"/></g>
        <path class="d-conflict" d="M34 92 h-10 v46 h10"/>
        <text class="d-label d-bad" x="14" y="115" transform="rotate(-90 14 115)" text-anchor="middle">conflict</text>
        ${FLOWS.map((d) => `<path class="d-flow" d="${d}" marker-end="url(#arr)"/>`).join("")}
        <g class="d-agent" transform="translate(282 100)"><rect class="d-side" x="5" y="6" width="128" height="56" rx="10"/><rect width="128" height="56" rx="10"/><circle class="d-live" cx="16" cy="18" r="3.5"/><text x="68" y="24" text-anchor="middle">coding agent</text><text class="d-sub" x="64" y="42" text-anchor="middle">reads the files</text></g>
        <path class="d-flow" d="M410 128 H478" marker-end="url(#arr)"/>
        <g class="d-file d-code" transform="translate(480 92)"><rect class="d-side" x="5" y="6" width="160" height="72" rx="10"/><rect width="160" height="72" rx="10"/><text x="80" y="22" text-anchor="middle">code &amp; pull requests</text>
          <g class="d-diff"><text class="d-add" x="14" y="41">+</text><rect class="d-add" x="26" y="35" width="96" height="5" rx="2"/>
          <text class="d-del" x="14" y="52">−</text><rect class="d-del" x="26" y="46" width="64" height="5" rx="2"/>
          <text class="d-add" x="14" y="63">+</text><rect class="d-add" x="26" y="57" width="118" height="5" rx="2"/></g></g>
        <g class="d-pulses">${FLOWS.map((d, i) => pulse(d, i)).join("")}${pulse("M410 128 H476", 1, 1.2)}</g>
        <path class="d-drift" d="M190 40 C 330 4, 520 14, 556 84"/>
        <g class="d-warn" transform="translate(560 84)"><circle r="8"/><text y="4" text-anchor="middle">!</text></g>
        <text class="d-label d-bad" x="375" y="58" text-anchor="middle">drift: stale reference to the code</text>
      </svg>
    </figure>`;

  // ---------- Citations (Google Scholar snapshot), shown as a breakdown in publications.bib ----------
  const C = S.citations;
  const citationsBox = () => `
    <details class="cites-details">
      <summary><span class="cs-key">Citations</span>
        <span class="cs-nums"><b>${C.total}</b> citations · h-index <b>${C.hIndex}</b> · i10-index <b>${C.i10}</b></span>
        <span class="cs-hint" aria-hidden="true"></span></summary>
      <div class="cites" aria-label="Citations per year">
        <div class="term-head"><span>Per year</span>${ext(S.links.scholar, "Google Scholar ↗")}</div>
        <div class="bars mono">${citationRows()}</div>
        ${C.byMonth ? monthChart() : ""}
      </div>
    </details>`;
  // Each year is a row of BINS cells; cells light up one by one and numbers count up when the breakdown opens.
  const BINS = 40;
  const citationRows = () => {
    const rows = Object.entries(C.byYear);
    const max = Math.max(1, ...rows.map((r) => r[1]));
    return rows.map(([y, n], r) => {
      const lit = n > 0 ? Math.max(1, Math.round((n / max) * BINS)) : 0;
      const cells = Array.from({ length: BINS }, (_, k) =>
        `<i class="cell${k < lit ? " lit" : ""}${k === lit - 1 ? " tip" : ""}" style="--k:${k};--r:${r}"></i>`).join("");
      return `<div class="bar-row" title="${n} citations in ${y}"><span class="yr">${y}</span>
        <span class="cells" aria-hidden="true">${cells}</span><span class="n count" data-to="${n}">${n}</span></div>`;
    }).join("");
  };

  // Last 12 months as columns of the same cells, lighting up after the yearly rows. Counts come from OpenAlex
  // (citing papers by publication month), because Google Scholar only reports citations per year.
  const LEVELS = 10;
  const monthChart = () => {
    const now = new Date(), months = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      months.push({ d, n: C.byMonth[key] || 0, partial: i === 0 });
    }
    const max = Math.max(1, ...months.map((m) => m.n)), start = Object.keys(C.byYear).length;
    const cols = months.map(({ d, n, partial }, c) => {
      const lit = n > 0 ? Math.max(1, Math.round((n / max) * LEVELS)) : 0;
      const label = d.toLocaleString("en", { month: "short" }) + (partial ? "*" : "");
      const when = d.toLocaleString("en", { month: "long", year: "numeric" });
      const cells = Array.from({ length: LEVELS }, (_, k) =>
        `<i class="cell${k < lit ? " lit" : ""}${k === lit - 1 ? " tip" : ""}" style="--k:${k};--r:${start + c * 0.25}"></i>`).join("");
      return `<div class="mcol" title="${n} citing papers published in ${when}${partial ? " (so far)" : ""}">
        <span class="n count" data-to="${n}">${n}</span><span class="mcells" aria-hidden="true">${cells}</span>
        <span class="mo">${label}</span><span class="myr">${c === 0 || d.getMonth() === 0 ? d.getFullYear() : ""}</span></div>`;
    }).join("");
    return `<div class="term-head months-head"><span>Per month, last 12 months</span>${ext("https://openalex.org", "OpenAlex ↗")}</div>
      <div class="months mono" aria-label="Citations per month, last 12 months">${cols}</div>`;
  };

  // ---------- Sections, each shown as a file ----------
  const boldName = (authors) => {
    let out = esc(authors);
    for (const n of S.authorNames) out = out.replaceAll(esc(n), `<strong>${esc(n)}</strong>`);
    return out;
  };
  const pubs = (label, list) => !list.length ? "" : `<h3>${label}</h3>` + list.map((p) => `
    <article class="pub">
      <div class="title">${ext("https://doi.org/" + p.doi, esc(p.title))}</div>
      <div class="authors">${boldName(p.authors)}</div>
      <span class="venue">${esc(p.venue)}${/\d{4}/.test(p.venue) ? "" : " " + p.year}${p.accept ? ` <span class="rate">(acceptance rate ${esc(p.accept)})</span>` : ""}</span>
      <div class="plinks">
        ${ext("https://doi.org/" + p.doi, "doi")}
        ${p.arxiv ? ext(`https://arxiv.org/pdf/${p.arxiv}`, "pdf") + ext(`https://arxiv.org/abs/${p.arxiv}`, "arXiv") : ""}
        ${(p.extra || []).map(([l, u]) => ext(u, esc(l))).join("")}
        ${BIB[p.doi] ? `<button class="bib-btn" data-doi="${esc(p.doi)}" aria-expanded="false">bib</button>` : ""}
      </div>
      ${BIB[p.doi] ? `<div class="bib" hidden><button class="bib-copy mono">copy</button><pre class="mono">${esc(BIB[p.doi])}</pre><div class="bib-src mono">source: ${DBLP[p.doi] ? ext(DBLP[p.doi].match(/biburl\s*=\s*\{([^}]*)\.bib\}/)[1], "dblp") : ext("https://doi.org/" + p.doi, "doi.org")}</div></div>` : ""}
    </article>`).join("");
  const entries = (label, list) => !list.length ? "" : `<h3>${label}</h3><ul class="rows">` + list.map((e) => `
    <li class="row${e.logo ? " has-logo" : ""}">
      <span class="when">${esc(e.years)}<small>${esc(e.place)}</small></span>
      <div class="what">${e.logo ? `<img class="entry-logo" src="logos/${esc(e.logo)}.svg" alt="" aria-hidden="true">` : ""}<div class="title">${esc(e.title)}</div><div class="sub">${esc(e.org)}${e.note ? " · " + esc(e.note) : ""}</div></div>
    </li>`).join("") + "</ul>";

  // News as dated rows, newest first; the first 5 are shown, the rest behind "show more".
  const NEWS_SHOWN = 5;
  const newsFeed = () => `<ol class="log rows">` + S.news.map((n, i) => `<li class="item row" data-type="${esc(n.type || "")}"${i >= NEWS_SHOWN ? " hidden" : ""}>
      <span class="when">${esc(n.date)}</span>
      <span class="what">${n.type ? `<span class="tag t-${esc(n.type)}">${esc(n.type)}</span>` : ""}${n.url ? ext(n.url, esc(n.text)) : esc(n.text)}</span></li>`).join("") + "</ol>" +
    (S.news.length > NEWS_SHOWN ? `<button id="log-more" class="more">SHOW MORE</button>` : "");

  // dblp entries where dblp has the paper, doi.org entries otherwise.
  const DBLP = window.DBLP_BIBTEX || {};
  const BIB = { ...(window.BIBTEX || {}), ...DBLP };
  const T = S.theses;
  const sections = [
    { id: "news", label: "Recent News", nav: "News", html: S.news.length ? newsFeed() : `<p class="muted">No news yet, check back later.</p>` },
    { id: "publications", label: "Publications", nav: "Publications", side: `(${ext(S.links.scholar, "Google Scholar")}, ${ext(S.links.dblp, "dblp")})`, html:
      pubs("Conference papers", S.conference) + pubs("Journal articles", S.journal) +
      pubs("Workshop papers", S.workshop) + pubs("Book chapters", S.chapters) + pubs("Preprints", S.preprints) + citationsBox() +
      `<aside class="pub-notice" aria-label="Copyright notice"><div class="pn-head"><span class="pn-icon" aria-hidden="true">©</span>copyright notice</div><p>The documents available here are provided by their authors for timely, noncommercial dissemination of scholarly work. All copyrights remain with their respective holders. Users must comply with applicable copyright restrictions, and redistribution or reposting requires explicit permission from the copyright holder.</p></aside>` },
    { id: "teaching", label: "Teaching", nav: "Teaching", html: `<ul class="rows">` + S.teaching.map((t) => `
      <li class="row">
        <span class="when">${esc(t.term.replace(/ semester/, ""))}<small>${esc(t.place)}</small></span>
        <div class="what">
          <div class="title">${esc(t.title)}</div>
          <div class="sub"><span class="kind">${esc(t.kind)}</span>${t.level ? ` · ${esc(t.level)}` : ""} · ${esc(t.role)}</div>
        </div>
      </li>`).join("") + "</ul>" },
    { id: "experience", label: "Experience & Education", nav: "Experience", html: entries("Experience", S.experience) + entries("Education", S.education) },
    { id: "theses", label: "Open Theses", nav: "Theses", html: `
      <div class="banner"><span class="pulse"></span><strong>Bachelor's and Master's theses</strong><span class="banner-sub">for students at Heidelberg University</span></div>
      <p>${esc(T.intro)}</p>
      <h3>Before you apply</h3>
      <ul class="checks">${T.requirements.map((t) => `<li><span class="box">[ ]</span>${esc(t)}</li>`).join("")}</ul>
      <p class="muted">${esc(T.note)}</p>
      <a class="pill cta" href="${esc(T.guidelines)}" target="_blank" rel="noopener">THESIS GUIDELINES ↗</a>` },
  ].filter((s) => s.html.trim());

  $("human").innerHTML = sections.map((s) => `
    <section class="blk" id="${s.id}">
      <h2 class="blk-h">${esc(s.label)}${s.side ? `<span class="side">${s.side}</span>` : ""}</h2>
      ${s.html}
    </section>`).join("");

  // Top bar: one link per section; the link of the section in view is marked.
  const navIn = document.querySelector(".topnav-in");
  navIn.querySelector(".nav-links").innerHTML = sections.map((s) => `<a href="#${s.id}">${esc(s.nav)}</a>`).join("");
  const navLinks = [...navIn.querySelectorAll(".nav-links a")];
  const seen = new Map();
  const markNav = () => {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const cur = atEnd ? sections[sections.length - 1] : sections.find((s) => seen.get(s.id));
    navLinks.forEach((a) => a.classList.toggle("on", !!cur && a.hash === "#" + cur.id));
  };
  const navObs = new IntersectionObserver((list) => {
    list.forEach((en) => seen.set(en.target.id, en.isIntersecting));
    markNav();
  }, { rootMargin: "-60px 0px -60% 0px" });
  addEventListener("scroll", markNav, { passive: true });
  sections.forEach((s) => navObs.observe(document.getElementById(s.id)));

  // Play the bins and count-up each time the breakdown is opened.
  const citesDetails = document.querySelector(".cites-details");
  citesDetails?.addEventListener("toggle", () => {
    const box = citesDetails.querySelector(".cites");
    box.classList.remove("on");
    if (!citesDetails.open) return;
    void box.offsetWidth;
    box.classList.add("on");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    box.querySelectorAll(".count").forEach((el) => {
      const to = +el.dataset.to, t0 = performance.now(), dur = 2800;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = "0";
      requestAnimationFrame(step);
    });
  });

  document.querySelectorAll(".bib-btn").forEach((b) => b.addEventListener("click", () => {
    const box = b.closest(".pub").querySelector(".bib");
    box.hidden = !box.hidden;
    b.setAttribute("aria-expanded", String(!box.hidden));
  }));
  const copyText = async (btn, text) => {
    try { await navigator.clipboard.writeText(text); btn.textContent = "copied"; }
    catch { btn.textContent = "copy failed"; }
    setTimeout(() => (btn.textContent = "copy"), 1500);
  };
  document.querySelectorAll(".bib-copy").forEach((b) => b.addEventListener("click", () => copyText(b, b.nextElementSibling.textContent)));
  // News: "show more" reveals the older items.
  $("log-more")?.addEventListener("click", (e) => {
    document.querySelectorAll(".log .item[hidden]").forEach((li) => (li.hidden = false));
    e.currentTarget.hidden = true;
  });

  // ---------- Opening stage: the top bar appears once it is scrolled past; "Pause" stops the drawings ----------
  new IntersectionObserver(([en]) => document.body.classList.toggle("past-stage", !en.isIntersecting), { threshold: 0.05 })
    .observe($("stage"));
  $("bg-pause").addEventListener("click", (e) => {
    const paused = document.body.classList.toggle("paused");
    e.currentTarget.setAttribute("aria-pressed", String(paused));
    e.currentTarget.textContent = paused ? "Play" : "Pause";
  });

  // ---------- Command palette (⌘K, Ctrl+K or /) ----------
  const allPubs = [...S.conference, ...S.journal, ...S.workshop, ...S.chapters, ...S.preprints];
  const go = (id) => () => $(id).scrollIntoView({ behavior: "smooth" });
  const open = (url) => () => window.open(url, "_blank", "noopener");
  const commands = [
    ...sections.map((s) => ({ label: `go to ${s.label}`, hint: "section", run: go(s.id) })),
    { label: "open llms.txt (plain-text version for AI agents)", hint: "link", run: open("llms.txt") },
    { label: "open thesis guidelines", hint: "link", run: open(T.guidelines) },
    { label: "copy email address", hint: "copy", run: () => navigator.clipboard?.writeText(S.contact.find((c) => c.key === "Email").value) },
    { label: "copy all BibTeX", hint: "copy", run: () => navigator.clipboard?.writeText(Object.values(BIB).join("\n\n")) },
    { label: "open Google Scholar", hint: "link", run: open(S.links.scholar) },
    { label: "open GitHub", hint: "link", run: open(S.links.github) },
    { label: "open LinkedIn", hint: "link", run: open(S.links.linkedin) },
    ...allPubs.map((p) => ({ label: p.title, hint: p.venue.replace(/ \(.*\)$/, ""), run: open(p.arxiv ? `https://arxiv.org/abs/${p.arxiv}` : "https://doi.org/" + p.doi) })),
    ...allPubs.filter((p) => BIB[p.doi]).map((p) => ({ label: `copy bibtex: ${p.title}`, hint: "copy", run: () => navigator.clipboard?.writeText(BIB[p.doi]) })),
  ];
  const pal = $("palette"), input = $("pal-input"), list = $("pal-list");
  let shown = [], sel = 0, lastFocus = null;
  const render = () => {
    const q = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    shown = commands.filter((c) => q.every((w) => (c.label + " " + c.hint).toLowerCase().includes(w))).slice(0, 12);
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    list.innerHTML = shown.length ? shown.map((c, i) =>
      `<li role="option" id="pal-${i}" aria-selected="${i === sel}" data-i="${i}"><span>${esc(c.label)}</span><span class="hint">${esc(c.hint)}</span></li>`).join("")
      : `<li class="none">no match</li>`;
    input.setAttribute("aria-activedescendant", shown.length ? `pal-${sel}` : "");
    list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  };
  const openPal = () => { lastFocus = document.activeElement; pal.hidden = false; input.value = ""; sel = 0; render(); input.focus(); };
  const closePal = () => { pal.hidden = true; lastFocus?.focus?.(); };
  const runSel = (i) => { const c = shown[i]; if (!c) return; closePal(); c.run(); };
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName);
    if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing && pal.hidden)) { e.preventDefault(); pal.hidden ? openPal() : closePal(); }
  });
  input.addEventListener("input", () => { sel = 0; render(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % Math.max(1, shown.length); render(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + shown.length) % Math.max(1, shown.length); render(); }
    else if (e.key === "Enter") { e.preventDefault(); runSel(sel); }
    else if (e.key === "Escape") { e.preventDefault(); closePal(); }
  });
  list.addEventListener("click", (e) => { const li = e.target.closest("li[data-i]"); if (li) runSel(+li.dataset.i); });
  pal.addEventListener("click", (e) => { if (e.target === pal) closePal(); });

  // ---------- Scroll animations (each runs once, when a section first comes into view) ----------
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    document.body.classList.add("anim");
    const files = [...document.querySelectorAll("#human .blk")];

    // Entries inside a section appear one after another.
    files.forEach((sec) => sec.querySelectorAll(".pub, .row, .checks li, h3, .banner, .cta")
      .forEach((el, i) => { el.classList.add("rise"); el.style.setProperty("--i", Math.min(i, 12)); }));

    // README diagram builds up: input files, the dots, arrows, agent, code, then the problems.
    const svg = document.querySelector(".diagram svg");
    if (svg) {
      const order = [".d-file:not(.d-code)", ".d-more", ".d-flow", ".d-agent", ".d-code", ".d-pulses", ".d-conflict, .d-drift, .d-warn, .d-bad"];
      let step = 0;
      order.forEach((sel) => {
        const els = [...svg.querySelectorAll(sel)];
        const each = sel === ".d-file:not(.d-code)";
        els.forEach((el) => { el.dataset.step = ""; el.style.setProperty("--s", step); if (each) step++; });
        if (!each) step++;
      });
    }

    const io = new IntersectionObserver((items) => {
      for (const it of items) {
        if (!it.isIntersecting) continue;
        const sec = it.target;
        io.unobserve(sec);
        sec.classList.add("in");
        // Thesis checklist ticks itself off.
        sec.querySelectorAll(".checks .box").forEach((b, i) => setTimeout(() => { b.textContent = "[✓]"; b.classList.add("done"); }, 900 + i * 380));
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    files.forEach((sec) => io.observe(sec));
  }

  // ---------- README diagram: tilts toward the pointer, like a board lying on a table ----------
  const dg = document.querySelector(".diagram");
  if (dg && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.matchMedia("(hover: hover)").matches) {
    dg.addEventListener("pointermove", (e) => {
      const b = dg.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
      dg.style.setProperty("--dx", `${(22 - y * 12).toFixed(2)}deg`);
      dg.style.setProperty("--dy", `${(x * 12).toFixed(2)}deg`);
    });
    dg.addEventListener("pointerleave", () => { dg.style.removeProperty("--dx"); dg.style.removeProperty("--dy"); });
  }

  // Sections are rendered by this script, so jump to a #hash link after rendering.
  if (location.hash && document.querySelector(location.hash)) document.querySelector(location.hash).scrollIntoView();
})();
