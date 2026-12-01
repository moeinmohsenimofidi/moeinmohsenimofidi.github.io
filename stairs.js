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
    { label: "coding agent", year: "2025", dy: 10, what: "an agent reads AGENTS.md, edits the files and runs the tests itself", draw: `
      ${robot(1)}
      <g transform="translate(42 -132) rotate(8)"><g class="doc"><path class="f" d="M0 0 h30 l8 8 v36 h-38z"/>${code(6, 14, [22, 16, 24, 14], "c-ink")}<text class="doc-t" x="19" y="54" text-anchor="middle">AGENTS.md</text></g></g>
      <path class="read" d="M40 -110 q-10 -2 -22 -8"/>` },
    { label: "agent teams", year: "2026", dy: 7, what: "a lead agent splits the work among subagents and merges their results", draw: `
      <path class="link" d="M-30 -100 Q-24 -150 -8 -176 M30 -100 Q24 -150 8 -176"/>
      <g transform="translate(-30 0)">${robot(0.7)}</g><g transform="translate(30 0)">${robot(0.7)}</g>
      <g class="fly"><g transform="translate(0 -128)">${robot(0.62)}
        <path class="flame" d="M-9 -2 q4 16 4 22 q-4 -6 -8 0 q0 -10 4 -22z M9 -2 q4 16 4 22 q-4 -6 -8 0 q0 -10 4 -22z"/></g></g>` },
  ];

  const STEP_X = 170, X0 = 110, Y0 = 478, RISE = 46;
  const pos = (i) => ({ x: X0 + i * STEP_X, y: Y0 - i * RISE });
  // each step is a solid block standing on the floor: a top face, a front face down to the floor,
  // and the right side face, seen from slightly above and to the right
  const HW = 63, DX = 18, DY = -12, BASE = Y0 + 46;
  const slab = (x, y) => {
    const t = y + 4; // front edge of the top face
    return `
    <path class="shadow" d="M${x - HW - 6} ${BASE} h${2 * HW + 6} l${DX + 30} ${-DY + 4} h${-2 * HW - 10}z"/>
    <ellipse class="halo" cx="${x + 6}" cy="${y - 40}" rx="92" ry="92"/>
    <path class="slab-side" d="M${x + HW} ${t} l${DX} ${DY} V${BASE + DY} l${-DX} ${-DY}z"/>
    <path class="slab-front" d="M${x - HW} ${t} h${2 * HW} V${BASE} h${-2 * HW}z"/>
    <path class="slab-tint" d="M${x - HW} ${t} h${2 * HW} V${BASE} h${-2 * HW}z"/>
    <path class="slab-top" d="M${x - HW} ${t} h${2 * HW} l${DX} ${DY} h${-2 * HW}z"/>
    <path class="slab-edge" d="M${x - HW + 1} ${t + 1} h${2 * HW - 2}"/>`;
  };

  // the dotted path the spark climbs: along the front edge of each step's top, curving up to the next one
  const P = FIGS.map((_, i) => pos(i));
  const trackD = `M${P[0].x - 56} ${P[0].y + 1} ` + P.map((p, i) => {
    const q = P[i + 1];
    return `L${p.x + 52} ${p.y + 1}` + (q ? ` C${p.x + 92} ${p.y + 1}, ${q.x - 92} ${q.y + 1}, ${q.x - 52} ${q.y + 1}` : ` L${p.x + 74} ${p.y + 1}`);
  }).join(" ");

  svg.insertAdjacentHTML("beforeend", `
    <defs>
      <radialGradient id="st-halo"><stop offset="0" stop-color="#e8a33d" stop-opacity=".28"/><stop offset=".6" stop-color="#c4122f" stop-opacity=".06"/><stop offset="1" stop-color="#c4122f" stop-opacity="0"/></radialGradient>
      <pattern id="st-dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="1.1" fill="#d9cfbb"/></pattern>
      <radialGradient id="st-fade"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <mask id="st-mask"><rect x="-200" y="-100" width="1640" height="760" fill="url(#st-fade)"/></mask>
      <filter id="st-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
      <linearGradient id="st-top" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f4ede0"/></linearGradient>
      <linearGradient id="st-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6efe2"/><stop offset="1" stop-color="#e2d4b9"/></linearGradient>
      <linearGradient id="st-side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dbcbab"/><stop offset="1" stop-color="#c3ae86"/></linearGradient>
      <linearGradient id="st-shadow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3c2d14" stop-opacity=".14"/><stop offset="1" stop-color="#3c2d14" stop-opacity="0"/></linearGradient>
    </defs>
    <rect class="grid" x="-200" y="-100" width="1640" height="760" fill="url(#st-dots)" mask="url(#st-mask)"/>
    ${FIGS.map((f, i) => {
      const { x, y } = pos(i);
      return `<g class="step" style="--i:${i}" data-i="${i}" tabindex="0" role="button" aria-label="${f.label}, ${f.year}: ${f.what}">
        ${slab(x, y)}
        <text class="cap" x="${x}" y="${y + 26}" text-anchor="middle">${f.label}</text>
        <text class="cap-y" x="${x}" y="${y + 40}" text-anchor="middle">${f.year}</text>
        <g class="fig" transform="translate(${x + 8} ${y + f.dy - 4})"><g class="lift">${f.draw}</g></g>
      </g>`;
    }).join("")}
    <path class="track" d="${trackD}"/>
    <path id="st-track" class="track-lit" d="${trackD}"/>
    <g class="spark-run"><circle class="trail" r="9" filter="url(#st-glow)"/><circle class="head" r="4"/></g>`);

  const steps = [...svg.querySelectorAll(".step")];
  const now = document.getElementById("stairs-now");
  let active = -1;
  const select = (i) => {
    if (i === active) return;
    active = i;
    steps.forEach((s, k) => { s.classList.toggle("on", k === i); s.classList.toggle("past", k < i); });
    if (now && i >= 0) now.innerHTML = `<b>${FIGS[i].year}</b> · ${FIGS[i].label}: ${FIGS[i].what}`;
  };

  // the spark climbs the track; the step nearest to it is selected
  const track = document.getElementById("st-track"), run = svg.querySelector(".spark-run");
  const len = track.getTotalLength();
  const stops = P.map((p) => {
    let best = 0, bd = 1e9;
    for (let s = 0; s <= len; s += 4) { const q = track.getPointAtLength(s); const d = Math.abs(q.x - p.x); if (d < bd) { bd = d; best = s; } }
    return best;
  });
  const CLIMB = 7500, REST = 1800; // ms for the whole climb, pause at the top
  let t0 = performance.now(), hover = -1, last = performance.now();
  const frame = (t) => {
    if (document.body.classList.contains("paused") || hover >= 0) t0 += t - last; // hold the spark where it is
    last = t;
    const cyc = (t - t0) % (CLIMB + REST), p = Math.min(1, cyc / CLIMB);
    const s = len * p, pt = track.getPointAtLength(s);
    run.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
    run.style.opacity = cyc > CLIMB + REST - 500 ? 0 : 1;
    track.style.strokeDashoffset = String(len - s);
    if (hover < 0) select(stops.reduce((k, st, i) => (s >= st - 60 ? i : k), 0));
    requestAnimationFrame(frame);
  };
  track.style.strokeDasharray = String(len);

  steps.forEach((st, i) => {
    st.addEventListener("pointerenter", () => { hover = i; select(i); });
    st.addEventListener("pointerleave", () => { hover = -1; });
    st.addEventListener("focus", () => { hover = i; select(i); });
    st.addEventListener("blur", () => { hover = -1; });
  });

  // the whole staircase leans a little toward the pointer
  const fig = svg.closest(".stairs");
  if (!still && matchMedia("(hover: hover)").matches) {
    fig.addEventListener("pointermove", (e) => {
      const b = fig.getBoundingClientRect();
      fig.style.setProperty("--tx", `${(((e.clientY - b.top) / b.height - 0.5) * -6).toFixed(2)}deg`);
      fig.style.setProperty("--ty", `${(((e.clientX - b.left) / b.width - 0.5) * 8).toFixed(2)}deg`);
    });
    fig.addEventListener("pointerleave", () => { fig.style.removeProperty("--tx"); fig.style.removeProperty("--ty"); });
  }

  if (still) { run.style.display = "none"; track.style.strokeDashoffset = "0"; select(FIGS.length - 1); }
  else requestAnimationFrame(frame);
})();
