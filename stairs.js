// Opening drawing: seven coding tools on a staircase, from punch cards to a team of agents.
// Line art in the style of a technical sketch: ink strokes on white, a few red and gold accents.
// Each figure is drawn around its base point (0, 0), with y going up as negative numbers.
(() => {
  const svg = document.getElementById("stairs-svg");
  if (!svg) return;

  const keys = (x, y, w, n) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * (w + 3)}" y="${y}" width="${w}" height="4" rx="1"/>`).join("");
  const code = (x, y, widths, cls = "") => widths.map((w, i) => `<rect class="${cls || (i % 3 === 1 ? "c-red" : i % 4 === 3 ? "c-gold" : "c-ink")}" x="${x + (i % 3 === 2 ? 8 : 0)}" y="${y + i * 7}" width="${w}" height="3" rx="1.5"/>`).join("");
  const laptop = (inner) => `
    <path class="f" d="M-58 -122 h116 a4 4 0 0 1 4 4 v74 h-124 v-74 a4 4 0 0 1 4 -4z"/>
    <rect class="scr" x="-52" y="-116" width="104" height="66" rx="2"/>
    ${inner}
    <path class="f" d="M-66 -44 h132 l12 18 h-156z"/>
    <g class="keys">${keys(-58, -40, 9, 10)}${keys(-60, -34, 9, 10)}</g>`;
  const robot = (s = 1, eyes = "eye") => `
    <g transform="scale(${s})">
      <line x1="0" y1="-148" x2="0" y2="-136"/><circle class="red" cx="0" cy="-151" r="4"/>
      <rect class="f" x="-22" y="-136" width="44" height="32" rx="8"/>
      <circle class="${eyes}" cx="-9" cy="-120" r="3.4"/><circle class="${eyes}" cx="9" cy="-120" r="3.4"/>
      <path d="M-7 -110 q7 5 14 0"/>
      <rect class="f" x="-26" y="-98" width="52" height="48" rx="7"/>
      <rect class="panel" x="-15" y="-90" width="30" height="18" rx="3"/><text class="prompt" x="-11" y="-77">&gt;_</text>
      <path d="M-26 -88 l-14 20 M26 -88 l14 20"/>
      <path d="M-12 -50 v34 M12 -50 v34"/><path class="f" d="M-20 -16 h14 v6 h-14z M6 -16 h14 v6 h-14z"/>
    </g>`;

  const FIGS = [
    // punch cards, two standing in a small holder
    { label: "punch cards", year: "1950s", dy: 8, draw: `
      <path class="f" d="M-40 -118 h64 l12 12 v76 h-76z" transform="translate(10 -6) rotate(6)"/>
      <path class="f" d="M-46 -112 h72 l14 14 v78 h-86z"/>
      <g class="holes">${[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2, 3, 4, 5, 6].filter((c) => (r * 3 + c * 5) % 4).map((c) => `<rect x="${-38 + c * 10}" y="${-96 + r * 11}" width="4" height="7"/>`).join("")).join("")}</g>
      <path class="f" d="M-54 -20 h104 v12 h-104z"/>` },
    // video terminal with a blinking cursor
    { label: "terminal", year: "1970s", dy: 16, draw: `
      <path class="f" d="M-48 -132 h96 a6 6 0 0 1 6 6 v76 a6 6 0 0 1 -6 6 h-96 a6 6 0 0 1 -6 -6 v-76 a6 6 0 0 1 6 -6z"/>
      <rect class="crt" x="-42" y="-124" width="84" height="66" rx="8"/>
      <text class="crt-t" x="-34" y="-104">$ make</text><text class="crt-t" x="-34" y="-90">ok</text>
      <text class="crt-t" x="-34" y="-76">$</text><rect class="cursor" x="-24" y="-84" width="7" height="10"/>
      <path class="f" d="M-62 -36 h124 l8 20 h-140z"/><g class="keys">${keys(-58, -31, 8, 11)}${keys(-62, -24, 8, 12)}</g>` },
    // desktop IDE: file tree on the left, code on the right
    { label: "IDE", year: "1990s", dy: 14, draw: `
      <rect class="f" x="-62" y="-140" width="124" height="88" rx="5"/>
      <rect class="scr" x="-56" y="-134" width="112" height="76" rx="2"/>
      <rect class="bar" x="-56" y="-134" width="112" height="9"/>
      <circle class="red" cx="-50" cy="-129.5" r="2"/><circle class="gold" cx="-43" cy="-129.5" r="2"/>
      <line class="thin" x1="-28" y1="-125" x2="-28" y2="-58"/>
      ${code(-52, -120, [18, 14, 20, 12, 16, 10, 18, 14])}
      ${code(-22, -120, [52, 38, 60, 30, 46, 54, 26, 40])}
      <path class="f" d="M-8 -52 h16 l4 30 h-24z"/><path class="f" d="M-34 -22 h68 v8 h-68z"/>` },
    // laptop with a grey suggestion that the Tab key accepts
    { label: "autocomplete", year: "2021", dy: 26, draw: laptop(`
      ${code(-46, -108, [50, 36, 62, 28, 44])}
      <rect class="ghost" x="-38" y="-73" width="70" height="3" rx="1.5"/><rect class="ghost" x="-38" y="-66" width="48" height="3" rx="1.5"/>
      <g class="tab-key"><rect class="f" x="40" y="-162" width="40" height="22" rx="5"/><text x="60" y="-147" text-anchor="middle">Tab</text><path class="thin" d="M44 -138 q-8 18 -28 26"/></g>`) },
    // laptop with a chat: a question and a typed reply
    { label: "chat assistant", year: "2022", dy: 26, draw: laptop(`
      <rect class="bubble" x="-46" y="-110" width="56" height="16" rx="7"/>${code(-40, -104, [34], "c-ink")}
      <rect class="bubble you" x="-12" y="-88" width="58" height="30" rx="7"/>${code(-6, -82, [44, 30, 38], "c-red")}
      <g transform="translate(56 -150)"><path class="red-f spark" d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3z"/></g>`) },
    // one coding agent that reads AGENTS.md
    { label: "coding agent", year: "2025", dy: 10, draw: `
      ${robot(1)}
      <g class="doc" transform="translate(42 -132) rotate(8)"><path class="f" d="M0 0 h30 l8 8 v36 h-38z"/>${code(6, 14, [22, 16, 24, 14], "c-ink")}<text class="doc-t" x="19" y="54" text-anchor="middle">AGENTS.md</text></g>` },
    // a team: two agents on the step, a lead agent flying above, linked to both
    { label: "agent teams", year: "2026", dy: 7, draw: `
      <path class="link" d="M-30 -100 Q-24 -150 -8 -176 M30 -100 Q24 -150 8 -176"/>
      <g transform="translate(-30 0)">${robot(0.7)}</g><g transform="translate(30 0)">${robot(0.7)}</g>
      <g class="fly"><g transform="translate(0 -128)">${robot(0.62)}
        <path class="flame" d="M-9 -2 q4 16 4 22 q-4 -6 -8 0 q0 -10 4 -22z M9 -2 q4 16 4 22 q-4 -6 -8 0 q0 -10 4 -22z"/></g></g>` },
  ];

  const STEP_X = 170, X0 = 110, Y0 = 478, RISE = 46;
  const slab = (x, y) => `
    <ellipse class="shadow" cx="${x + 6}" cy="${y + 20}" rx="70" ry="7"/>
    <path class="slab-front" d="M${x - 58} ${y + 6} h126 v12 h-126z"/>
    <path class="slab-top" d="M${x - 70} ${y - 6} h126 l12 12 h-126z"/>`;

  svg.innerHTML += FIGS.map((f, i) => {
    const x = X0 + i * STEP_X, y = Y0 - i * RISE;
    return `<g class="step" style="--i:${i}">
      ${slab(x, y)}
      <g class="fig" transform="translate(${x} ${y + f.dy - 2})">${f.draw}</g>
      <text class="cap" x="${x}" y="${y + 44}" text-anchor="middle">${f.label}</text>
      <text class="cap-y" x="${x}" y="${y + 60}" text-anchor="middle">${f.year}</text>
    </g>`;
  }).join("");
})();
