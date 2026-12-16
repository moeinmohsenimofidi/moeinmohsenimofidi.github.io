// Opening drawing: seven coding tools on a staircase, from punch cards to a team of agents.
// Line art in the style of a technical sketch: ink strokes on white, a few red and gold accents.
// A spark travels up a dotted path; each step it reaches lights up and the line under the
// drawing says what changed at that step. Hovering a step selects it. Each figure also has a small
// animation of its own (cards being punched, code being typed, a suggestion accepted with Tab...).
// Each figure is drawn around its base point (0, 0), with y going up as negative numbers.
(() => {
  const svg = document.getElementById("stairs-svg");
  if (!svg) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const keys = (x, y, w, n) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * (w + 3)}" y="${y}" width="${w}" height="4" rx="1"/>`).join("");
  // lines of code; each line has an index (--l) so CSS can type them out one after another
  const code = (x, y, widths, cls = "") => widths.map((w, i) => `<rect class="ln ${cls || (i % 3 === 1 ? "c-red" : i % 4 === 3 ? "c-gold" : "c-ink")}" style="--l:${i}" x="${x + (i % 3 === 2 ? 8 : 0)}" y="${y + i * 7}" width="${w}" height="3" rx="1.5"/>`).join("");
  const laptop = (inner) => `
    <path class="f" d="M-58 -122 h116 a4 4 0 0 1 4 4 v74 h-124 v-74 a4 4 0 0 1 4 -4z"/>
    <rect class="scr" x="-52" y="-116" width="104" height="66" rx="2"/>
    ${inner}
    <path class="f" d="M-66 -44 h132 l12 18 h-156z"/>
    <g class="keys">${keys(-58, -40, 9, 10)}${keys(-60, -34, 9, 10)}</g>`;
  const robot = (s = 1) => `
    <g transform="scale(${s})">
      <line x1="0" y1="-148" x2="0" y2="-136"/><circle class="red antenna" cx="0" cy="-151" r="4"/>
      <rect class="f" x="-22" y="-136" width="44" height="32" rx="8"/>
      <circle class="eye" cx="-9" cy="-120" r="3.4"/><circle class="eye" cx="9" cy="-120" r="3.4"/>
      <path d="M-7 -110 q7 5 14 0"/>
      <rect class="f" x="-26" y="-98" width="52" height="48" rx="7"/>
      <rect class="panel" x="-15" y="-90" width="30" height="18" rx="3"/><text class="prompt" x="-11" y="-77">&gt;_</text>
      <path d="M-26 -88 l-14 20 M26 -88 l14 20"/>
      <path d="M-12 -50 v34 M12 -50 v34"/><path class="f" d="M-20 -16 h14 v6 h-14z M6 -16 h14 v6 h-14z"/>
    </g>`;

  const FIGS = [
    { label: "punch cards", year: "1950s", dy: 8, what: "programs punched into cards and run in batches, one card per line", draw: `
      <path class="f" d="M-40 -118 h64 l12 12 v76 h-76z" transform="translate(10 -6) rotate(6)"/>
      <path class="f" d="M-46 -112 h72 l14 14 v78 h-86z"/>
      <g class="holes">${[0, 1, 2, 3, 4, 5].flatMap((r) => [0, 1, 2, 3, 4, 5, 6].filter((c) => (r * 3 + c * 5) % 4).map((c) => [r, c])).map(([r, c], n) => `<rect style="--h:${n}" x="${-38 + c * 10}" y="${-96 + r * 11}" width="4" height="7"/>`).join("")}</g>
      <path class="f" d="M-54 -20 h104 v12 h-104z"/>` },
    { label: "terminal", year: "1970s", dy: 16, what: "time-sharing terminals: type a command, read the answer on the screen", draw: `
      <path class="f" d="M-48 -132 h96 a6 6 0 0 1 6 6 v76 a6 6 0 0 1 -6 6 h-96 a6 6 0 0 1 -6 -6 v-76 a6 6 0 0 1 6 -6z"/>
      <rect class="crt" x="-42" y="-124" width="84" height="66" rx="8"/>
      <g class="tty"><text class="crt-t" style="--l:0" x="-34" y="-104">$ make</text><text class="crt-t" style="--l:1" x="-34" y="-90">ok</text>
      <text class="crt-t" style="--l:2" x="-34" y="-76">$</text></g><rect class="cursor" x="-24" y="-84" width="7" height="10"/>
      <rect class="scan" x="-42" y="-124" width="84" height="6"/>
      <path class="f" d="M-62 -36 h124 l8 20 h-140z"/><g class="keys">${keys(-58, -31, 8, 11)}${keys(-62, -24, 8, 12)}</g>` },
    { label: "IDE", year: "1990s", dy: 14, what: "editor, compiler and debugger in one window", draw: `
      <rect class="f" x="-62" y="-140" width="124" height="88" rx="5"/>
      <rect class="scr" x="-56" y="-134" width="112" height="76" rx="2"/>
      <rect class="bar" x="-56" y="-134" width="112" height="9"/>
      <circle class="red" cx="-50" cy="-129.5" r="2"/><circle class="gold" cx="-43" cy="-129.5" r="2"/>
      <line class="thin" x1="-28" y1="-125" x2="-28" y2="-58"/>
      ${code(-52, -120, [18, 14, 20, 12, 16, 10, 18, 14], "c-tree")}
      <g class="typing">${code(-22, -120, [52, 38, 60, 30, 46, 54, 26, 40])}</g>
      <path class="f" d="M-8 -52 h16 l4 30 h-24z"/><path class="f" d="M-34 -22 h68 v8 h-68z"/>` },
    { label: "autocomplete", year: "2021", dy: 26, what: "a model suggests the next lines in grey, and Tab accepts them", draw: laptop(`
      ${code(-46, -108, [50, 36, 62, 28, 44], "c-fix")}
      <rect class="ghost" x="-38" y="-73" width="70" height="3" rx="1.5"/><rect class="ghost" x="-38" y="-66" width="48" height="3" rx="1.5"/>
      <g class="tab-key"><rect class="f" x="40" y="-162" width="40" height="22" rx="5"/><text x="60" y="-147" text-anchor="middle">Tab</text></g>
      <path class="thin" d="M44 -138 q-8 18 -28 26"/>`) },
    { label: "chat assistant", year: "2022", dy: 26, what: "ask in plain language, then paste the answer into the code", draw: laptop(`
      <g class="msg" style="--m:0"><rect class="bubble" x="-46" y="-110" width="56" height="16" rx="7"/>${code(-40, -104, [34], "c-ink")}</g>
      <g class="msg" style="--m:1"><rect class="bubble you" x="-12" y="-88" width="58" height="30" rx="7"/>${code(-6, -82, [44, 30, 38], "c-red")}</g>
      <g class="dots"><circle cx="-40" cy="-62" r="2"/><circle cx="-33" cy="-62" r="2"/><circle cx="-26" cy="-62" r="2"/></g>
      <g transform="translate(56 -150)"><path class="red-f spark" d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3z"/></g>`) },
    // the context files agents read, popping up one at a time; the agent glances at each and takes it in
    { label: "coding agent", year: "2025", dy: 10, what: "an agent reads AGENTS.md, CLAUDE.md, skills and settings, then edits the files and runs the tests", draw: `
      <g transform="translate(-20 0) scale(.95)">${robot(1)}</g>
      ${[["AGENTS.md", "b-red"], ["CLAUDE.md", "b-gold"], ["SKILL.md", "b-blue"], ["settings.json", "b-ink"]].map(([name, band], d) => `
      <g class="rd" style="--d:${d}">
        <path class="beam" d="M-9 -114 L28 -154 L28 -100 Z"/>
        <g transform="translate(30 -158)"><path class="f" d="M0 0 h34 l8 8 v44 h-42z"/><rect class="${band}" x="5" y="6" width="22" height="6" rx="1.5"/>
          ${name.endsWith(".json") ? `<text class="json" x="21" y="34" text-anchor="middle">{ }</text>` : code(6, 18, [28, 20, 26, 16], "c-ink")}
          <text class="doc-t" x="21" y="64" text-anchor="middle">${name}</text></g>
      </g>`).join("")}` },
    // a team of three agents, one further back, each on its own task; a task card travels between them
    // and each agent nods when the card reaches it
    { label: "agent teams", year: "2026", dy: 7, what: "a team of agents, each on its own task, passing the work between them", draw: `
      <g transform="translate(8 -46)"><g class="bot far" style="--b:1">${robot(0.5)}
        <g transform="translate(0 -98)"><rect class="f" x="-11" y="-11" width="22" height="22" rx="5"/><path class="tick" d="M-5.5 0 l4 4 l7 -7.5"/></g></g></g>
      <g transform="translate(-56 0)"><g class="bot" style="--b:0">${robot(0.64)}
        <g transform="translate(0 -122)"><rect class="f" x="-11" y="-11" width="22" height="22" rx="5"/><text class="task-t" x="0" y="3.5" text-anchor="middle">&lt;/&gt;</text></g></g></g>
      <g transform="translate(62 0)"><g class="bot" style="--b:2">${robot(0.64)}
        <g transform="translate(0 -122)"><rect class="f" x="-11" y="-11" width="22" height="22" rx="5"/><circle class="thin" cx="-1.5" cy="-1.5" r="4.5"/><path class="thin" d="M2 2 l4.5 4.5"/></g></g></g>
      <g class="card"><rect class="f" x="-9" y="-11" width="18" height="22" rx="2.5"/><rect class="c-red" x="-5" y="-6" width="10" height="2.4" rx="1"/><rect class="c-ink" x="-5" y="-1.5" width="8" height="2.4" rx="1"/><rect class="c-ink" x="-5" y="3" width="9" height="2.4" rx="1"/></g>` },
  ];

  const STEP_X = 163, X0 = 100, Y0 = 478, RISE = 46, VW = 1240, VH = 560, LAST_GAP = 58;
  // the last step (agent teams) stands a little further away, to give its animation room
  const pos = (i) => ({ x: X0 + i * STEP_X + (i === FIGS.length - 1 ? LAST_GAP : 0), y: Y0 - i * RISE });

  // the dotted path the spark climbs: just under each item, curving up to the next one
  const P = FIGS.map((_, i) => pos(i));
  const trackD = `M${P[0].x - 70} ${P[0].y + 14} ` + P.map((p, i) => {
    const q = P[i + 1];
    return `L${p.x + 50} ${p.y + 14}` + (q ? ` C${p.x + 95} ${p.y + 14}, ${q.x - 95} ${q.y + 14}, ${q.x - 50} ${q.y + 14}` : ` L${p.x + 80} ${p.y + 14}`);
  }).join(" ");

  svg.insertAdjacentHTML("beforeend", `
    <defs>
      <radialGradient id="st-halo"><stop offset="0" stop-color="#e8a33d" stop-opacity=".3"/><stop offset=".6" stop-color="#c4122f" stop-opacity=".06"/><stop offset="1" stop-color="#c4122f" stop-opacity="0"/></radialGradient>
      <pattern id="st-dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1.1" fill="#d9cfbb"/></pattern>
      <!-- natural look: a faint wobble so lines look drawn by hand, and a soft paper-grain wash for filled shapes -->
      <filter id="st-hand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="1.4"/></filter>
      <linearGradient id="st-wash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#f3ead8"/></linearGradient>
      <linearGradient id="st-screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef4f6"/><stop offset="1" stop-color="#dfe9ec"/></linearGradient>
      <radialGradient id="st-fade"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <mask id="st-mask"><rect x="-200" y="-100" width="1640" height="760" fill="url(#st-fade)"/></mask>
      <filter id="st-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    <rect class="grid" x="-200" y="-100" width="1640" height="760" fill="url(#st-dots)" mask="url(#st-mask)"/>
    ${P.map((p, i) => `<ellipse class="halo" data-i="${i}" cx="${p.x}" cy="${p.y - 80}" rx="105" ry="105"/>`).join("")}
    <path class="track" d="${trackD}"/>
    <path id="st-track" class="track-lit" d="${trackD}"/>
    <g class="spark-run"><circle class="trail" r="9" filter="url(#st-glow)"/><circle class="head" r="4"/></g>`);

  // Each item is real 3D: the drawing is stacked several times, each copy a few pixels further back
  // and darker, so turning the item shows its thickness. Items sit over the drawing above at the
  // same coordinates, and CSS turns them with perspective.
  const box = document.createElement("div");
  box.className = "st-box";
  svg.replaceWith(box);
  box.append(svg);
  const DEPTH = 7, VB = "-95 -225 190 235", BW = 228, BH = 340; // item box in drawing units; the drawing fills its upper part
  const layer = (f, cls, k = 0) => `<svg class="layer ${cls}" style="--k:${k}" viewBox="${VB}" aria-hidden="true"><g class="fig" transform="translate(0 ${f.dy})">${f.draw}</g></svg>`;
  box.insertAdjacentHTML("beforeend", `<div class="st-items">${FIGS.map((f, i) => {
    const { x, y } = pos(i);
    return `<div class="st-item" style="--i:${i};left:${((x - BW / 2) / VW) * 100}%;top:${((y - BH + 73) / VH) * 100}%;width:${(BW / VW) * 100}%;height:${(BH / VH) * 100}%"
      data-i="${i}" tabindex="0" role="button" aria-label="${f.label}, ${f.year}: ${f.what}">
      <div class="item-shadow"></div>
      <div class="item-3d">${Array.from({ length: DEPTH }, (_, k) => layer(f, "depth", DEPTH - k)).join("")}${layer(f, "face")}</div>
      <div class="item-cap"><b>${f.label}</b><span>${f.year}</span></div>
    </div>`;
  }).join("")}</div>`);

  const steps = [...box.querySelectorAll(".st-item")], halos = [...svg.querySelectorAll(".halo")];
  const now = document.getElementById("stairs-now");
  let active = -1;
  const select = (i) => {
    if (i === active) return;
    active = i;
    steps.forEach((s, k) => { s.classList.toggle("on", k === i); s.classList.toggle("past", k < i); });
    halos.forEach((h, k) => h.classList.toggle("on", k === i));
    if (now && i >= 0) now.innerHTML = `<b>${FIGS[i].year}</b> · ${FIGS[i].label}: ${FIGS[i].what}`;
  };

  // the spark climbs the track; the item nearest to it is selected
  const track = document.getElementById("st-track"), run = svg.querySelector(".spark-run");
  const len = track.getTotalLength();
  const stops = P.map((p) => {
    let best = 0, bd = 1e9;
    for (let s = 0; s <= len; s += 4) { const q = track.getPointAtLength(s); const d = Math.abs(q.x - p.x); if (d < bd) { bd = d; best = s; } }
    return best;
  });
  // The intro: the spark climbs once in CLIMB ms; the loading count follows it and waits for the page
  // to finish loading. At 100% the intro fades out, is removed, and the site comes in (html.arise).
  const CLIMB = 4600, root = document.documentElement;
  const intro = document.getElementById("intro"), pctEl = document.getElementById("intro-pct");
  const dial = document.getElementById("intro-dial"), ring = document.getElementById("dial-ring"), hint = document.getElementById("dial-hint");
  // holding the dial (pointer, or Space/Enter on the keyboard) runs the climb three times faster
  let boost = false;
  const setBoost = (on) => { boost = on && !done; dial.classList.toggle("boost", boost); hint.textContent = boost ? "faster…" : "hold to speed up"; };
  dial.addEventListener("pointerdown", (e) => { e.preventDefault(); dial.setPointerCapture?.(e.pointerId); setBoost(true); });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) => dial.addEventListener(ev, () => setBoost(false)));
  dial.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); setBoost(true); } });
  dial.addEventListener("keyup", () => setBoost(false));
  dial.addEventListener("blur", () => setBoost(false));
  let loaded = document.readyState === "complete", done = false, raf = 0;
  let hover = -1; // the item under the pointer, if any
  addEventListener("load", () => { loaded = true; });
  const finish = () => {
    if (done) return;
    done = true;
    try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
    root.classList.add("intro-out");
    setTimeout(() => {
      cancelAnimationFrame(raf);
      intro.remove();
      root.classList.remove("intro-on", "intro-out");
      root.classList.add("arise");
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 850);
  };
  document.getElementById("intro-skip").addEventListener("click", finish);
  intro.addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); });
  let p = 0, last = performance.now();
  const frame = (t) => {
    const dt = Math.max(0, t - last); // the first frame can be stamped slightly before the start
    last = t;
    p = Math.min(1, p + (dt / CLIMB) * (boost ? 3 : 1));
    const s = len * p, pt = track.getPointAtLength(s);
    run.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
    track.style.strokeDashoffset = String(len - s);
    if (hover < 0) select(stops.reduce((k, st, i) => (s >= st - 60 ? i : k), 0));
    const pct = p < 1 || loaded ? Math.round(p * 100) : 99;
    pctEl.textContent = pct;
    ring.style.strokeDashoffset = String(100 - pct);
    dial.setAttribute("aria-valuenow", pct);
    if (pct === 100) { setBoost(false); dial.classList.add("full"); hint.textContent = "ready"; setTimeout(finish, 450); }
    else raf = requestAnimationFrame(frame);
  };
  track.style.strokeDasharray = String(len);

  // hover: the item turns toward the pointer and comes forward; click: it spins once
  const canTilt = !still && matchMedia("(hover: hover)").matches;
  steps.forEach((st, i) => {
    st.addEventListener("pointerenter", () => { hover = i; select(i); st.classList.add("hot"); });
    st.addEventListener("pointerleave", () => { hover = -1; st.classList.remove("hot"); st.style.removeProperty("--rx"); st.style.removeProperty("--ry"); });
    st.addEventListener("focus", () => { hover = i; select(i); });
    st.addEventListener("blur", () => { hover = -1; });
    if (canTilt) st.addEventListener("pointermove", (e) => {
      const b = st.getBoundingClientRect();
      st.style.setProperty("--ry", `${(((e.clientX - b.left) / b.width - 0.5) * 50).toFixed(1)}deg`);
      st.style.setProperty("--rx", `${(((e.clientY - b.top) / b.height - 0.5) * -34).toFixed(1)}deg`);
    });
    if (!still) st.addEventListener("click", () => {
      st.classList.remove("spin"); void st.offsetWidth; st.classList.add("spin");
    });
    st.addEventListener("animationend", (e) => { if (e.animationName === "spin-y") st.classList.remove("spin"); });
    st.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !still) { e.preventDefault(); st.click(); } });
  });

  if (root.classList.contains("intro-on")) raf = requestAnimationFrame(frame);
  else intro.remove(); // no intro on this visit
})();
