/* Inline SVG illustrations. Diagrams are schematic and not to scale. */
const ILLUS = (() => {
  const C = {
    kaaba: "#1b1b1f",
    gold: "#c9a24a",
    goldLight: "#e6c878",
    green: "#1f9d55",
    greenGlow: "#4ade80",
    marble: "#f4f1ea",
    line: "#9aa3ad",
    ink: "#2d3a3a",
    muted: "#6b7780",
    accent: "#0f766e",
    sea: "#cfe6f2",
    skin: "#d9b38c",
    cloth: "#ffffff",
  };
  const T = (x, y, s, o = {}) =>
    `<text x="${x}" y="${y}" font-size="${o.size || 10}" fill="${o.fill || C.ink}" text-anchor="${o.anchor || "middle"}" font-weight="${o.weight || 500}"${o.ar ? ' class="svg-ar"' : ""}>${s}</text>`;

  const defs = `
    <defs>
      <marker id="arw" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="${C.accent}"/>
      </marker>
      <marker id="arwG" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill="${C.gold}"/>
      </marker>
      <radialGradient id="glow"><stop offset="0" stop-color="${C.greenGlow}" stop-opacity=".9"/><stop offset="1" stop-color="${C.greenGlow}" stop-opacity="0"/></radialGradient>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f3b3a"/><stop offset="1" stop-color="#1d5c58"/></linearGradient>
    </defs>`;

  /* ---------- Top-down Maṭāf ---------- */
  function mataf(opts = {}) {
    const cx = 170, cy = 150, h = 48, R = 94;
    const E = [cx + h, cy], N = [cx, cy - h], W = [cx - h, cy], Sth = [cx, cy + h];
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const d1 = lerp(E, N, 0.24), d2 = lerp(E, N, 0.46);
    const h1 = lerp(N, W, 0.1), h2 = lerp(N, W, 0.9);
    const pt = (deg) => [cx + R * Math.cos((deg * Math.PI) / 180), cy + R * Math.sin((deg * Math.PI) / 180)];
    // counter-clockwise on screen = decreasing angle; arc sweep-flag 0
    const arc = (a1, a2, extra = "") => {
      const [x1, y1] = pt(a1), [x2, y2] = pt(a2);
      return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}" ${extra}/>`;
    };
    const arrows = [-15, -105, -195, -285]
      .map((a) => arc(a, a - 50, `fill="none" stroke="${C.accent}" stroke-width="3" stroke-linecap="round" marker-end="url(#arw)"`))
      .join("");
    const yamani = arc(88, 4, `fill="none" stroke="${C.gold}" stroke-width="7" stroke-linecap="round" opacity=".85"`);
    const round = opts.mode === "round" ? opts.n : null;

    return `<svg viewBox="0 0 340 300" role="img" aria-label="Top-down diagram of the Kaʿbah showing the tawaf start line at the Black Stone and the counter-clockwise direction">
      ${defs}
      <rect width="340" height="300" rx="18" fill="${C.marble}"/>
      <circle cx="${cx}" cy="${cy}" r="${R + 26}" fill="#fbfaf6" stroke="#e5e0d4"/>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.line}" stroke-width="1.2" stroke-dasharray="3 5"/>
      ${yamani}
      ${arrows}
      <!-- start line -->
      <line x1="${E[0] + 4}" y1="${cy}" x2="316" y2="${cy}" stroke="${C.green}" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="322" cy="${cy}" r="14" fill="url(#glow)"/>
      <rect x="318" y="${cy - 7}" width="8" height="14" rx="2" fill="${C.green}"/>
      ${T(336, cy - 22, "green light", { size: 9, fill: C.green, weight: 700, anchor: "end" })}
      ${T(292, cy - 7, "start/end", { size: 9, fill: C.green, weight: 700 })}
      <!-- Hijr Ismail -->
      <path d="M${h1[0].toFixed(1)} ${h1[1].toFixed(1)} A30 30 0 0 0 ${h2[0].toFixed(1)} ${h2[1].toFixed(1)}" fill="none" stroke="#b9b2a3" stroke-width="5" stroke-linecap="round"/>
      <line x1="70" y1="70" x2="130" y2="110" stroke="${C.muted}" stroke-width="1"/>
      ${T(56, 52, "Ḥijr Ismāʿīl", { size: 9.5, weight: 700 })}
      ${T(56, 64, "walk outside it", { size: 8, fill: C.muted })}
      <!-- Kaaba -->
      <polygon points="${E} ${N} ${W} ${Sth}" fill="${C.kaaba}"/>
      <polygon points="${lerp(E, [cx, cy], 0.18)} ${lerp(N, [cx, cy], 0.18)} ${lerp(W, [cx, cy], 0.18)} ${lerp(Sth, [cx, cy], 0.18)}" fill="none" stroke="${C.gold}" stroke-width="2"/>
      <line x1="${d1[0]}" y1="${d1[1]}" x2="${d2[0]}" y2="${d2[1]}" stroke="${C.goldLight}" stroke-width="5" stroke-linecap="round"/>
      ${T(cx, cy + 4, round ? `${round}/7` : "الكعبة", { size: round ? 16 : 13, fill: C.goldLight, weight: 700, ar: !round })}
      <!-- Black Stone -->
      <circle cx="${E[0] + 1}" cy="${cy}" r="5.5" fill="#3a2f2a" stroke="#d7d7d7" stroke-width="2.5"/>
      <line x1="${E[0] + 5}" y1="${cy + 4}" x2="296" y2="190" stroke="${C.muted}" stroke-width="1"/>
      ${T(304, 202, "Black Stone", { size: 10, weight: 700 })}
      ${T(304, 216, "الحجر الأسود", { size: 11, ar: true })}
      <!-- corners -->
      <circle cx="${Sth[0]}" cy="${Sth[1]}" r="4" fill="${C.gold}"/>
      ${T(cx, Sth[1] + 18, "Yemeni Corner", { size: 10, weight: 700 })}
      ${T(cx, Sth[1] + 30, "usually too crowded — walk on", { size: 8, fill: C.muted })}
      ${T(W[0] - 8, cy + 4, "Shāmī", { size: 9, anchor: "end", fill: C.muted })}
      ${T(N[0] + 6, N[1] - 8, "ʿIrāqī", { size: 9, anchor: "start", fill: C.muted })}
      <!-- door + maqam -->
      ${T(207, 124, "door", { size: 8, fill: C.muted, anchor: "start" })}
      <rect x="221" y="96" width="14" height="14" rx="4" fill="${C.gold}" stroke="#8a6d27"/>
      <line x1="234" y1="97" x2="270" y2="70" stroke="${C.muted}" stroke-width="1"/>
      ${T(284, 52, "Maqām", { size: 9.5, weight: 700 })}
      ${T(284, 64, "Ibrāhīm", { size: 9.5, weight: 700 })}
      <!-- yamani dua label -->
      ${T(250, 252, "رَبَّنَا آتِنَا", { size: 11, fill: "#8a6d27", weight: 700, ar: true })}
      ${T(250, 263, "between the two corners", { size: 8, fill: C.muted })}
      <!-- compass & legend -->
      <g transform="translate(22 230)"><path d="M0 12 L6 -6 L12 12 L6 7 z" fill="${C.muted}"/>${T(6, 26, "N", { size: 9, fill: C.muted, weight: 700 })}</g>
      ${T(24, 282, "Kaʿbah on your LEFT ↺", { size: 10, anchor: "start", fill: C.accent, weight: 700 })}
      ${T(316, 282, "Ṣafā ↘", { size: 9, anchor: "end", fill: C.muted })}
      ${T(336, 22, "Marwah ↗", { size: 9, anchor: "end", fill: C.muted })}
    </svg>`;
  }

  /* ---------- Saʿī track ---------- */
  function sai(opts = {}) {
    const n = opts.mode === "lap" ? opts.n : 1;
    const forward = n % 2 === 1; // Safa -> Marwah
    const x1 = 62, x2 = 278, y = 96;
    const gz1 = 103, gz2 = 135;
    const arrow = forward
      ? `<line x1="${x1 + 18}" y1="${y}" x2="${x2 - 18}" y2="${y}" stroke="${C.accent}" stroke-width="4" marker-end="url(#arw)"/>`
      : `<line x1="${x2 - 18}" y1="${y}" x2="${x1 + 18}" y2="${y}" stroke="${C.accent}" stroke-width="4" marker-end="url(#arw)"/>`;
    const dots = Array.from({ length: 7 }, (_, i) => {
      const done = opts.mode === "lap" && i + 1 < n;
      const cur = opts.mode === "lap" && i + 1 === n;
      return `<circle cx="${110 + i * 20}" cy="150" r="6" fill="${done ? C.accent : cur ? C.gold : "#fff"}" stroke="${cur ? "#8a6d27" : C.accent}" stroke-width="1.5"/>`;
    }).join("");
    const hill = (x, label, ar, end) => `
      <path d="M${x - 30} ${y + 18} Q${x} ${y - 30} ${x + 30} ${y + 18} z" fill="#d8cbb0" stroke="#b8a888"/>
      <path d="M${x - 14} ${y + 4} q6 -10 14 -6 q8 -8 12 4" fill="none" stroke="#a39373" stroke-width="2"/>
      ${T(x, y + 36, label, { size: 11, weight: 700 })}
      ${T(x, y + 50, ar, { size: 11, ar: true })}
      ${end ? T(x, y - 34, end, { size: 8.5, fill: C.accent, weight: 700 }) : ""}
      <line x1="${x}" y1="${y - 22}" x2="${x}" y2="${y - 52}" stroke="${C.muted}" stroke-width="1.5" marker-end="url(#arwG)"/>`;
    return `<svg viewBox="0 0 340 170" role="img" aria-label="Diagram of the saʿī route between Ṣafā and Marwah with the green-light section">
      ${defs}
      <rect width="340" height="170" rx="18" fill="${C.marble}"/>
      <rect x="${x1}" y="${y - 14}" width="${x2 - x1}" height="28" rx="6" fill="#ece7dc"/>
      <rect x="${gz1}" y="${y - 14}" width="${gz2 - gz1}" height="28" fill="#c9f0d6"/>
      <circle cx="${gz1}" cy="${y - 22}" r="9" fill="url(#glow)"/><rect x="${gz1 - 3}" y="${y - 28}" width="6" height="12" rx="2" fill="${C.green}"/>
      <circle cx="${gz2}" cy="${y - 22}" r="9" fill="url(#glow)"/><rect x="${gz2 - 3}" y="${y - 28}" width="6" height="12" rx="2" fill="${C.green}"/>
      ${T((gz1 + gz2) / 2, y - 36, "green lights", { size: 9, fill: C.green, weight: 700 })}
      ${T((gz1 + gz2) / 2, y + 28, "men jog here", { size: 8.5, fill: C.green, weight: 600 })}
      ${arrow}
      ${hill(x1, "Ṣafā", "الصفا", "start")}
      ${hill(x2, "Marwah", "المروة", "finish (lap 7)")}
      ${T(x1 + 34, 16, "↑ face the Kaʿbah on each hill", { size: 8.5, anchor: "start", fill: C.muted })}
      ${dots}
      ${T(170, 166, opts.mode === "lap" ? `lap ${n} of 7 — ${forward ? "Ṣafā → Marwah" : "Marwah → Ṣafā"}` : "odd laps → Marwah · even laps → Ṣafā", { size: 8.5, fill: C.muted })}
    </svg>`;
  }

  /* ---------- Iḥrām clothing ---------- */
  function ihram() {
    const man = (ox, idtiba) => `
      <g transform="translate(${ox} 0)">
        <circle cx="50" cy="38" r="15" fill="${C.skin}"/>
        <rect x="44" y="51" width="12" height="9" fill="${C.skin}"/>
        <!-- arms -->
        <rect x="18" y="64" width="12" height="62" rx="6" fill="${C.skin}"/>
        <rect x="70" y="64" width="12" height="62" rx="6" fill="${C.skin}"/>
        <!-- torso -->
        <path d="M26 62 Q50 54 74 62 L72 124 L28 124 z" fill="${C.skin}"/>
        ${idtiba
          ? `<path d="M50 58 Q66 56 78 64 L82 104 L72 126 L28 126 L28 106 Q40 94 46 76 z" fill="${C.cloth}" stroke="#c9ccd1"/>
             <path d="M46 76 Q38 96 28 106" fill="none" stroke="#c9ccd1"/>`
          : `<path d="M22 64 Q50 52 78 64 L84 118 L74 128 L26 128 L16 118 z" fill="${C.cloth}" stroke="#c9ccd1"/>
             <path d="M38 60 Q50 80 62 60" fill="none" stroke="#c9ccd1"/>`}
        <!-- izar -->
        <path d="M26 122 L74 122 L77 192 L23 192 z" fill="${C.cloth}" stroke="#c9ccd1"/>
        <line x1="64" y1="124" x2="62" y2="190" stroke="#dfe2e6"/>
        <!-- legs & sandals -->
        <rect x="33" y="192" width="11" height="16" fill="${C.skin}"/><rect x="56" y="192" width="11" height="16" fill="${C.skin}"/>
        <rect x="29" y="207" width="18" height="5" rx="2" fill="#7a5a3a"/><rect x="53" y="207" width="18" height="5" rx="2" fill="#7a5a3a"/>
      </g>`;
    const woman = (ox) => `
      <g transform="translate(${ox} 0)">
        <path d="M30 40 Q30 16 50 16 Q70 16 70 40 L74 66 L26 66 z" fill="#5b6b73"/>
        <ellipse cx="50" cy="39" rx="11" ry="14" fill="${C.skin}"/>
        <path d="M24 62 Q50 52 76 62 L86 208 L14 208 z" fill="#4a5a62"/>
        <path d="M24 66 L14 124 L22 126 L30 84" fill="#4a5a62"/>
        <path d="M76 66 L86 124 L78 126 L70 84" fill="#4a5a62"/>
        <circle cx="18" cy="130" r="5" fill="${C.skin}"/><circle cx="82" cy="130" r="5" fill="${C.skin}"/>
        <rect x="34" y="206" width="14" height="6" rx="2" fill="#333"/><rect x="52" y="206" width="14" height="6" rx="2" fill="#333"/>
      </g>`;
    return `<svg viewBox="0 0 340 262" role="img" aria-label="Iḥrām clothing for men, iḍṭibāʿ during ṭawāf, and women's clothing">
      <rect width="340" height="262" rx="18" fill="${C.marble}"/>
      ${man(4, false)}
      ${man(118, true)}
      ${woman(232)}
      ${T(54, 230, "Men", { size: 11, weight: 700 })}
      ${T(54, 244, "izār + ridā'", { size: 9, fill: C.muted })}
      ${T(168, 230, "Men in ṭawāf", { size: 11, weight: 700 })}
      ${T(168, 244, "right shoulder bare", { size: 9, fill: C.muted })}
      ${T(282, 230, "Women", { size: 11, weight: 700 })}
      ${T(282, 244, "face & hands uncovered", { size: 9, fill: C.muted })}
      ${T(170, 258, "No head covering for men · no niqāb or gloves for women", { size: 8.5, fill: C.accent, weight: 600 })}
    </svg>`;
  }

  /* ---------- Miqāt map (schematic) ---------- */
  function miqat() {
    const cx = 175, cy = 160;
    const place = (bearing, r) => [cx + r * Math.sin((bearing * Math.PI) / 180), cy - r * Math.cos((bearing * Math.PI) / 180)];
    const pts = {
      dh: place(355, 126),
      ju: place(318, 78),
      di: place(45, 54),
      qa: place(78, 50),
      ya: place(178, 58),
      jd: place(280, 26),
    };
    const dot = (p, col = C.accent) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5" fill="${col}" stroke="#fff" stroke-width="1.5"/>`;
    const lab = (p, a, b, anchor, dx = 0, dy = 0) =>
      T((p[0] + dx).toFixed(1), (p[1] + dy).toFixed(1), a, { size: 9.5, anchor, weight: 700 }) +
      (b ? T((p[0] + dx).toFixed(1), (p[1] + dy + 11).toFixed(1), b, { size: 8, anchor, fill: C.muted }) : "");
    const poly = [pts.dh, pts.di, pts.qa, pts.ya, pts.ju].map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
    return `<svg viewBox="0 0 340 300" role="img" aria-label="Schematic map of the five miqāt locations around Makkah">
      <rect width="340" height="300" rx="18" fill="#f7f3e9"/>
      <path d="M0 0 L98 0 C104 60 112 100 116 130 S118 210 140 300 L0 300 z" fill="${C.sea}"/>
      ${T(48, 210, "Red Sea", { size: 10, fill: "#5b8aa3", weight: 600 })}
      <polygon points="${poly}" fill="rgba(15,118,110,.08)" stroke="${C.accent}" stroke-dasharray="4 4"/>
      ${dot(pts.dh)}${lab(pts.dh, "Dhul-Ḥulayfah", "Abyār ʿAlī · from Madinah", "start", 9, 4)}
      ${dot(pts.ju)}${lab(pts.ju, "Al-Juḥfah", "near Rābigh · from the NW", "end", -9, 4)}
      ${dot(pts.di)}${lab(pts.di, "Dhāt ʿIrq", "from Iraq / NE", "start", 9, 0)}
      ${dot(pts.qa)}${lab(pts.qa, "Qarn al-Manāzil", "as-Sayl al-Kabīr", "start", 9, 8)}
      ${dot(pts.ya)}${lab(pts.ya, "Yalamlam", "from Yemen / the south", "middle", 0, 18)}
      ${dot(pts.jd, "#9aa3ad")}${lab(pts.jd, "Jeddah", "inside the miqāt", "end", -8, 4)}
      <circle cx="${cx}" cy="${cy}" r="11" fill="${C.kaaba}"/><rect x="${cx - 4}" y="${cy - 4}" width="8" height="8" fill="${C.gold}"/>
      ${T(cx, cy + 24, "Makkah", { size: 11, weight: 700 })}
      <g transform="translate(306 26)"><path d="M0 12 L6 -6 L12 12 L6 7 z" fill="${C.muted}"/>${T(6, 26, "N", { size: 9, fill: C.muted, weight: 700 })}</g>
      ${T(330, 290, "schematic · not to scale", { size: 8, anchor: "end", fill: C.muted })}
      ${T(12, 290, "Flying in? Enter iḥrām in the air", { size: 8.5, anchor: "start", fill: C.accent, weight: 700 })}
    </svg>`;
  }

  /* ---------- Kaʿbah ---------- */
  function kaaba() {
    return `<svg viewBox="0 0 340 190" role="img" aria-label="The Kaʿbah">
      ${defs}
      <rect width="340" height="190" rx="18" fill="url(#sky)"/>
      <g opacity=".25" fill="none" stroke="#fff">
        <ellipse cx="170" cy="168" rx="160" ry="20"/><ellipse cx="170" cy="168" rx="120" ry="14"/><ellipse cx="170" cy="168" rx="200" ry="28"/>
      </g>
      <rect x="0" y="160" width="340" height="30" fill="#f4f1ea" opacity=".12"/>
      <!-- right face -->
      <polygon points="210,62 262,48 262,148 210,162" fill="#0b0b0d"/>
      <!-- front face -->
      <polygon points="98,52 210,62 210,162 98,150" fill="${C.kaaba}"/>
      <!-- roof edge -->
      <polygon points="98,52 150,40 262,48 210,62" fill="#2a2a30"/>
      <!-- gold band -->
      <polygon points="98,74 210,84 210,96 98,86" fill="${C.gold}"/>
      <polygon points="210,84 262,71 262,83 210,96" fill="#a8862f"/>
      <g fill="${C.goldLight}" opacity=".7"><rect x="108" y="78" width="16" height="2"/><rect x="132" y="80" width="16" height="2"/><rect x="156" y="82" width="16" height="2"/><rect x="180" y="84" width="16" height="2"/></g>
      <!-- door (elevated) -->
      <polygon points="122,100 150,102.5 150,142 122,139.5" fill="${C.gold}"/>
      <polygon points="125,104 147,106 147,138 125,136" fill="#b38f3c"/>
      <circle cx="102" cy="134" r="3.2" fill="#ddd"/>
      <text x="170" y="182" font-size="11" fill="#e6c878" text-anchor="middle" class="svg-ar">الْبَيْتُ الْحَرَامُ</text>
    </svg>`;
  }

  /* ---------- Maqām prayer line ---------- */
  function maqam() {
    return `<svg viewBox="0 0 340 150" role="img" aria-label="Praying two rakʿahs with Maqām Ibrāhīm between you and the Kaʿbah">
      ${defs}
      <rect width="340" height="150" rx="18" fill="${C.marble}"/>
      <line x1="20" y1="118" x2="320" y2="118" stroke="#ddd6c6" stroke-width="2"/>
      <!-- person in sujud-ready standing -->
      <g transform="translate(52 40)">
        <circle cx="16" cy="10" r="9" fill="${C.skin}"/>
        <path d="M2 24 Q16 18 30 24 L32 78 L0 78 z" fill="#fff" stroke="#c9ccd1"/>
        <rect x="6" y="40" width="20" height="8" rx="4" fill="${C.skin}"/>
      </g>
      <!-- maqam -->
      <g transform="translate(150 62)">
        <rect x="0" y="16" width="34" height="40" rx="4" fill="${C.gold}" opacity=".9"/>
        <path d="M0 18 Q17 -6 34 18 z" fill="${C.goldLight}"/>
        <rect x="6" y="24" width="22" height="26" rx="2" fill="#f7eccc" opacity=".8"/>
      </g>
      <!-- kaaba -->
      <polygon points="240,44 310,44 310,118 240,118" fill="${C.kaaba}"/>
      <rect x="240" y="60" width="70" height="8" fill="${C.gold}"/>
      <line x1="92" y1="30" x2="232" y2="30" stroke="${C.accent}" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#arw)"/>
      ${T(68, 136, "you", { size: 10, weight: 700 })}
      ${T(167, 136, "Maqām Ibrāhīm", { size: 10, weight: 700 })}
      ${T(275, 136, "Kaʿbah", { size: 10, weight: 700 })}
      ${T(162, 22, "qiblah", { size: 9, fill: C.accent, weight: 600 })}
    </svg>`;
  }

  /* ---------- Entering with right foot ---------- */
  function door() {
    const foot = (x, y, flip, fill) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)">
        <path d="M0 0 C10 -2 14 10 12 24 C10 36 2 40 -2 34 C-6 26 -8 6 0 0 z" fill="${fill}"/>
        <circle cx="2" cy="-6" r="2.4" fill="${fill}"/><circle cx="7" cy="-5" r="2.1" fill="${fill}"/><circle cx="11" cy="-2" r="1.8" fill="${fill}"/></g>`;
    return `<svg viewBox="0 0 340 160" role="img" aria-label="Enter the masjid with the right foot first">
      ${defs}
      <rect width="340" height="160" rx="18" fill="${C.marble}"/>
      <path d="M110 140 L110 60 Q170 4 230 60 L230 140 z" fill="#e9e2d0" stroke="#cbbf9f" stroke-width="3"/>
      <path d="M128 140 L128 66 Q170 26 212 66 L212 140 z" fill="#2f5d57"/>
      <g opacity=".35" stroke="${C.goldLight}" fill="none"><path d="M140 70 Q170 40 200 70"/><path d="M150 80 Q170 60 190 80"/></g>
      ${foot(178, 96, false, C.gold)}
      ${foot(160, 112, true, "#bfb6a3")}
      ${T(270, 92, "Right foot", { size: 11, weight: 700, fill: "#8a6d27" })}
      ${T(270, 106, "first, going in", { size: 9, fill: C.muted })}
      ${T(66, 120, "Left foot", { size: 11, weight: 700, fill: C.muted })}
      ${T(66, 134, "first, going out", { size: 9, fill: C.muted })}
    </svg>`;
  }

  /* ---------- Zamzam ---------- */
  function zamzam() {
    return `<svg viewBox="0 0 340 140" role="img" aria-label="Zamzam water cooler and cup">
      <rect width="340" height="140" rx="18" fill="${C.marble}"/>
      <rect x="120" y="22" width="56" height="96" rx="10" fill="#e2e8ec" stroke="#b9c3ca"/>
      <rect x="130" y="34" width="36" height="22" rx="4" fill="#fff" stroke="#b9c3ca"/>
      <text x="148" y="50" font-size="11" text-anchor="middle" fill="${C.accent}" class="svg-ar">زمزم</text>
      <rect x="142" y="66" width="12" height="8" rx="2" fill="#8fa0aa"/>
      <path d="M196 70 L232 70 L228 116 L200 116 z" fill="#fff" stroke="#b9c3ca"/>
      <path d="M198 82 L230 82 L228 114 L200 114 z" fill="#bfe3f2"/>
      ${T(214, 132, "drink, then make any du‘ā' you wish", { size: 9, fill: C.muted })}
    </svg>`;
  }

  /* ---------- Shaving / trimming ---------- */
  function halq() {
    return `<svg viewBox="0 0 340 150" role="img" aria-label="Men shave or trim; women trim a fingertip's length">
      <rect width="340" height="150" rx="18" fill="${C.marble}"/>
      <!-- men: head -->
      <g transform="translate(40 26)">
        <ellipse cx="50" cy="44" rx="30" ry="34" fill="${C.skin}"/>
        <path d="M22 34 Q50 4 78 34" fill="none" stroke="#6b5444" stroke-width="2" stroke-dasharray="2 3"/>
        <g transform="translate(78 0) rotate(30)"><rect x="0" y="0" width="8" height="34" rx="3" fill="#7d8a93"/><rect x="-4" y="-6" width="16" height="7" rx="2" fill="#c3cbd1"/></g>
      </g>
      ${T(90, 124, "Men", { size: 11, weight: 700 })}
      ${T(90, 137, "shave (best) or trim all over", { size: 9, fill: C.muted })}
      <!-- women: fingertip -->
      <g transform="translate(200 34)">
        <path d="M30 70 L30 18 Q30 4 44 4 Q58 4 58 18 L58 70 z" fill="${C.skin}"/>
        <path d="M34 22 Q44 12 54 22" fill="none" stroke="#b98d65"/>
        <path d="M66 4 L74 4 L74 24 L66 24" fill="none" stroke="${C.accent}" stroke-width="2"/>
        ${T(80, 18, "≈", { size: 12, anchor: "start", fill: C.accent, weight: 700 })}
        <path d="M86 40 q14 -6 28 0 q-14 6 -28 0" fill="#4a3a30"/>
        <path d="M100 30 l10 20 M110 30 l-10 20" stroke="#7d8a93" stroke-width="2"/>
      </g>
      ${T(250, 124, "Women", { size: 11, weight: 700 })}
      ${T(250, 137, "trim a fingertip's length", { size: 9, fill: C.muted })}
    </svg>`;
  }

  /* ---------- Istilām options ---------- */
  function istilam() {
    const card = (x, title, sub, icon) => `
      <g transform="translate(${x} 0)">
        <rect x="4" y="6" width="102" height="118" rx="12" fill="#fff" stroke="#e4ded0"/>
        ${icon}
        ${T(55, 98, title, { size: 9.5, weight: 700 })}
        ${T(55, 111, sub, { size: 8, fill: C.muted })}
      </g>`;
    const stone = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="12" fill="#3a2f2a" stroke="#d7d7d7" stroke-width="4"/>`;
    const hand = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-5" y="0" width="10" height="22" rx="5" fill="${C.skin}"/><rect x="-9" y="16" width="18" height="18" rx="6" fill="${C.skin}"/></g>`;
    return `<svg viewBox="0 0 340 130" role="img" aria-label="Three ways to greet the Black Stone: kiss it, touch and kiss the hand, or point and say Allahu akbar">
      <rect width="340" height="130" rx="18" fill="${C.marble}"/>
      ${card(0, "1. Kiss it", "only if easy", stone(55, 46) + `<path d="M34 64 q21 10 42 0" fill="none" stroke="${C.accent}" stroke-width="2"/>`)}
      ${card(113, "2. Touch, kiss hand", "if you can reach", stone(42, 46) + hand(68, 34, -60))}
      ${card(226, "3. Point, say takbīr", "from where you are", stone(30, 46) + `<line x1="46" y1="46" x2="72" y2="46" stroke="${C.accent}" stroke-width="2" stroke-dasharray="3 3"/>` + hand(84, 30, 0))}
    </svg>`;
  }

  return { mataf, sai, ihram, miqat, kaaba, maqam, door, zamzam, halq, istilam };
})();
