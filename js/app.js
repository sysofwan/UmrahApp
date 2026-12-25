(() => {
  /* Keep in step with VERSION in sw.js ("umrah-v29"). */
  const APP_VERSION = 29;
  /* Generated artwork that replaces an SVG illustration (see docs/image-prompts.md).
     Every file here must also be listed in ASSETS in sw.js. */
  const IMAGES = {
    kaaba: { src: "img/kaaba.webp", w: 1200, h: 750, alt: "The Kaʿbah in Masjid al-Ḥarām, with its gold door, the Black Stone at the corner and the curved wall of Ḥijr Ismāʿīl" },
    // labels: one caption per equal-width column, under each figure (kept as text so it stays readable).
    ihram: { src: "img/ihram.webp", w: 1200, h: 703, alt: "Iḥrām clothing: a man in two white sheets, the same man in iḍṭibāʿ with the right shoulder bare, and a woman in ordinary modest clothes",
      labels: ["Men: two white sheets", "During ṭawāf: right shoulder bare", "Women: normal modest clothes"] },
    miqat: { src: "img/miqat.webp", w: 1100, h: 1114, alt: "Map of the five miqāt around Makkah: Dhul-Ḥulayfah near Madinah to the north, al-Juḥfah to the north-west, Dhāt ʿIrq to the north-east, Qarn al-Manāzil to the east and Yalamlam to the south. Jeddah is inside the boundary.",
      caption: "Not to scale. Enter iḥrām at the miqāt on your route. Jeddah is inside the boundary." },
    mataf: { src: "img/mataf.webp", w: 1100, h: 829, alt: "Top-down diagram of ṭawāf: walk counter-clockwise with the Kaʿbah on your left. Start and end each round at the green-light line level with the Black Stone (east corner). Walk outside Ḥijr Ismāʿīl. Say rabbanā ātinā from the Yemeni Corner (south corner) to the Black Stone." },
    istilam: { src: "img/istilam.webp", w: 1200, h: 388, alt: "Three ways to greet the Black Stone: kiss it; touch it with your right hand and kiss your hand; or, from a distance, raise your right hand towards it and say Allāhu akbar.",
      labels: ["1. Kiss it", "2. Touch it, kiss your hand", "3. Point, say Allāhu akbar"],
      caption: "Pick whichever is easy. If you only point, don't kiss your hand." },
    maqam: { src: "img/maqam.webp", w: 1200, h: 768, alt: "Praying two rakʿahs with Maqām Ibrāhīm between you and the Kaʿbah, both shoulders covered" },
    // Mirrored from the original so the cup is in the right hand.
    zamzam: { src: "img/zamzam.webp", w: 1100, h: 907, alt: "A cup of Zamzam water held in the right hand, in front of the Zamzam coolers and stacks of cups" },
    sai: { src: "img/sai.webp", w: 1200, h: 484, alt: "The saʿī corridor between Ṣafā and Marwah. Men jog between the green lights, a short section nearer Ṣafā.",
      caption: "Start at Ṣafā, finish at Marwah: 7 laps. Ṣafā → Marwah is one lap." },
    halq: { src: "img/halq.webp", w: 1200, h: 523, alt: "Men: a head shaved smooth, or the hair clipped short all over. Women: a hand snipping just the ends of the hair.",
      labels: ["Men: shave the whole head (best), or trim all over", "Women: trim a fingertip's length from the ends"] },
    door: { src: "img/door.webp", w: 1200, h: 676, alt: "Stepping into the masjid through a gold door, right foot first. The left foot is first when going out." },
  };
  /* A generated image, with optional per-column labels under it and an optional caption. */
  function imageFigure(img, cls = "") {
    const labels = img.labels ? `<div class="cols" aria-hidden="true">${img.labels.map((l) => `<span>${l}</span>`).join("")}</div>` : "";
    const caption = img.caption ? `<figcaption>${img.caption}</figcaption>` : "";
    return `<figure class="illus ${cls}"><img src="${img.src}" alt="${img.alt}" width="${img.w}" height="${img.h}" decoding="async">${labels}${caption}</figure>`;
  }
  const KEY_IDX = "umrah.idx";
  const KEY_SET = "umrah.settings";
  const view = document.getElementById("view");
  const bar = document.getElementById("progress-fill");
  const secEl = document.getElementById("section");
  const posEl = document.getElementById("pos");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");

  const defaults = { en: true, size: 1, wake: false };
  let settings = { ...defaults, ...JSON.parse(localStorage.getItem(KEY_SET) || "{}") };
  let idx = Math.min(Math.max(parseInt(localStorage.getItem(KEY_IDX) || "0", 10) || 0, 0), SCREENS.length - 1);
  const fromHash = SCREENS.findIndex((s) => "#" + s.id === location.hash);
  if (fromHash >= 0) idx = fromHash;

  const GRADE = {
    sahih: ["Ṣaḥīḥ", "g-sahih"],
    hasan: ["Ḥasan", "g-hasan"],
    athar: ["Athar", "g-athar"],
    quran: ["Qur'an", "g-quran"],
    general: ["Reference", "g-general"],
  };

  const srcList = (src) =>
    !src || !src.length
      ? ""
      : `<ul class="src">${src
          .map((s) => {
            const g = GRADE[s.grade];
            return `<li>${g ? `<span class="grade ${g[1]}">${g[0]}</span>` : ""}<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`;
          })
          .join("")}</ul>`;

  function renderDua(key) {
    const d = DUA[key];
    const topGrade = d.src && d.src[0] && GRADE[d.src[0].grade];
    return `<section class="dua">
      <header><h3>${d.title}</h3>${topGrade ? `<span class="grade ${topGrade[1]}">${topGrade[0]}</span>` : ""}</header>
      <p class="ar" lang="ar" dir="rtl">${d.ar}</p>
      ${settings.en ? `<p class="en">${d.en}</p>` : ""}
      ${d.note ? `<p class="dnote">${d.note}</p>` : ""}
      <details><summary>Source</summary>${srcList(d.src)}</details>
    </section>`;
  }

  function renderCounter(c) {
    const total = 7;
    const r = 52, circ = 2 * Math.PI * r, gap = 6;
    const seg = circ / total - gap;
    const segs = Array.from({ length: total }, (_, i) => {
      const cls = i + 1 < c.n ? "done" : i + 1 === c.n ? "cur" : "todo";
      return `<circle class="seg ${cls}" cx="64" cy="64" r="${r}" stroke-dasharray="${seg} ${circ - seg}" stroke-dashoffset="${-(i * (circ / total)) + circ / 4}"/>`;
    }).join("");
    const label = c.kind === "tawaf" ? "Round" : "Lap";
    const sub = c.kind === "tawaf"
      ? c.n <= 3 ? "Men: brisk walk" : "Walk normally"
      : c.n % 2 ? "Ṣafā → Marwah" : "Marwah → Ṣafā";
    return `<div class="counter">
      <svg viewBox="0 0 128 128" class="ring">${segs}</svg>
      <div class="cnum"><span class="clabel">${label}</span><b>${c.n}</b><span class="cof">of 7</span></div>
      <div class="csub">${sub}</div>
    </div>`;
  }

  function collectSources() {
    const all = new Map();
    const add = (s) => s && s.url && !all.has(s.url + s.label) && all.set(s.url + s.label, s);
    Object.values(DUA).forEach((d) => (d.src || []).forEach(add));
    SCREENS.forEach((sc) => {
      (sc.refsAfter || []).forEach(add);
      sc.blocks.forEach((b) => {
        if (b.t === "refs") b.items.forEach(add);
        if (b.t === "note" && b.src) b.src.forEach(add);
        if (b.t === "madhhab" && b.src) b.src.forEach(add);
      });
    });
    const groups = [
      ["Qur'an", (u) => u.includes("quran.com")],
      ["Ṣaḥīḥ al-Bukhārī", (u) => u.includes("/bukhari")],
      ["Ṣaḥīḥ Muslim", (u) => u.includes("/muslim")],
      ["Sunan Abī Dāwūd", (u) => u.includes("/abudawud")],
      ["Jāmiʿ at-Tirmidhī", (u) => u.includes("/tirmidhi")],
      ["Sunan an-Nasā'ī", (u) => u.includes("/nasai")],
      ["Sunan Ibn Mājah", (u) => u.includes("/ibnmajah")],
      ["Fiqh rulings of the madhhabs", (u) => /dar-alifta|binbaz|dorar\.net\/feqhia/.test(u)],
      ["Other hadith & athar", (u) => /dorar|hadithunlocked|hadithanswers/.test(u)],
      ["Official guidance", () => true],
    ];
    const out = groups.map(([name]) => [name, []]);
    for (const s of all.values()) {
      const gi = groups.findIndex(([, f]) => f(s.url));
      out[gi][1].push(s);
    }
    return out.filter(([, items]) => items.length);
  }

  function renderSources() {
    const groups = collectSources();
    return `
      <section class="card">
        <h3>Method</h3>
        <p>Each recitation was checked against the primary collections on <a href="https://sunnah.com" target="_blank" rel="noopener">sunnah.com</a> and the Qur'an on <a href="https://quran.com" target="_blank" rel="noopener">quran.com</a>. Gradings for hadith outside al-Bukhārī and Muslim follow al-Albānī as listed on sunnah.com, unless stated otherwise. Practical details follow the Saudi Ministry of Hajj guidance.</p>
        <ul class="legend">
          <li><span class="grade g-quran">Qur'an</span> a verse of the Qur'an</li>
          <li><span class="grade g-sahih">Ṣaḥīḥ</span> an authentic hadith from the Prophet ﷺ</li>
          <li><span class="grade g-hasan">Ḥasan</span> a sound hadith, acceptable as evidence</li>
          <li><span class="grade g-athar">Athar</span> a Companion's practice: may be followed, but not attributed to the Prophet ﷺ</li>
          <li><span class="grade g-general">Reference</span> a fatwa or official guidance</li>
        </ul>
      </section>
      ${groups.map(([name, items]) => `<section class="card"><h3>${name}</h3>${srcList(items)}</section>`).join("")}
      <section class="card">
        <h3>Disclaimer</h3>
        <p>This guide follows the ʿUmrah of the Prophet ﷺ as described by Jābir (Ṣaḥīḥ Muslim 1218) and related authentic narrations. It is a practical guide, not a fatwā. If you're unsure about something, ask a trusted scholar.</p>
      </section>`;
  }

  function renderBlock(b) {
    switch (b.t) {
      case "p": return `<p class="body">${b.text}</p>`;
      case "list": return `<section class="card">${b.title ? `<h3>${b.title}</h3>` : ""}<ul class="bul">${b.items.map((i) => `<li>${i}</li>`).join("")}</ul></section>`;
      case "steps": return `<section class="card">${b.title ? `<h3>${b.title}</h3>` : ""}<ol class="num">${b.items.map((i) => `<li>${i}</li>`).join("")}</ol></section>`;
      case "dua": return renderDua(b.key);
      case "note": return `<aside class="note ${b.kind}">${b.text}${b.src ? srcList(b.src) : ""}</aside>`;
      case "who": return `<section class="who"><div><h4>Men</h4><p>${b.men}</p></div><div><h4>Women</h4><p>${b.women}</p></div></section>`;
      case "madhhab": return `<details class="refs madhhab"><summary>Where the madhhabs differ</summary><ul class="bul">${b.items.map((i) => `<li>${i}</li>`).join("")}</ul>${b.tail ? `<p class="hint">${b.tail}</p>` : ""}${b.src ? srcList(b.src) : ""}</details>`;
      case "refs": return `<details class="refs"><summary>References (${b.items.length})</summary>${srcList(b.items)}</details>`;
      case "istilam": return imageFigure(IMAGES.istilam);
      case "sources": return renderSources();
      case "restart": return `<button class="btn ghost wide" data-act="restart">Start a new ʿUmrah</button>`;
      default: return "";
    }
  }

  function render(dir = 0) {
    const s = SCREENS[idx];
    document.documentElement.style.setProperty("--fs", settings.size);
    secEl.textContent = s.section;
    posEl.textContent = `${idx + 1} / ${SCREENS.length}`;
    bar.style.width = `${((idx + 1) / SCREENS.length) * 100}%`;
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === SCREENS.length - 1;
    nextBtn.querySelector("span").textContent = s.nextLabel || (idx === SCREENS.length - 1 ? "End" : "Next");
    nextBtn.classList.toggle("round", !!s.counter);

    const hero = !s.hero ? ""
      : IMAGES[s.hero] ? imageFigure(IMAGES[s.hero], "hero")
      : `<figure class="illus hero">${ILLUS[s.hero](s.heroOpts || {})}</figure>`;
    const counter = s.counter ? renderCounter(s.counter) : "";
    const blocks = s.blocks.map(renderBlock).join("");
    const after = s.refsAfter ? renderBlock({ t: "refs", items: s.refsAfter }) : "";

    const el = document.createElement("article");
    el.className = "screen" + (dir > 0 ? " in-right" : dir < 0 ? " in-left" : "");
    el.innerHTML = `
      <h1>${s.title}</h1>
      ${s.subtitle ? `<p class="subtitle">${s.subtitle}</p>` : ""}
      ${counter}
      ${hero}
      ${blocks}
      ${after}
      <div class="endpad"></div>`;
    view.replaceChildren(el);
    view.scrollTop = 0;
    localStorage.setItem(KEY_IDX, idx);
    history.replaceState(null, "", "#" + s.id);
  }

  function go(delta) {
    const n = idx + delta;
    if (n < 0 || n >= SCREENS.length) return;
    if (delta > 0 && SCREENS[idx].counter && navigator.vibrate) navigator.vibrate(40);
    idx = n;
    render(delta);
  }
  function jump(i) { idx = i; render(0); closeSheets(); }

  prevBtn.addEventListener("click", () => go(-1));
  nextBtn.addEventListener("click", () => go(1));
  document.addEventListener("keydown", (e) => {
    if (document.querySelector(".sheet.open")) { if (e.key === "Escape") closeSheets(); return; }
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  });

  /* iOS home-screen apps can get a web view shorter than the screen (WebKit
     bug 313800): it stops above the home indicator, but safe-area-inset-bottom
     is still reported, which leaves a gap under the footer. When that happens,
     drop the bottom safe-area padding (class "short-vp" on <html>). */
  const standalone = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
  function fitScreen() {
    let short = false;
    if (navigator.standalone === true) { // iOS home-screen app only
      const portrait = window.innerHeight >= window.innerWidth;
      const sh = portrait ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
      short = sh - window.innerHeight > 8;
    }
    document.documentElement.classList.toggle("short-vp", short);
  }
  fitScreen();
  window.addEventListener("resize", fitScreen);
  window.addEventListener("orientationchange", () => setTimeout(fitScreen, 300));

  /* Dragging on the top or bottom bar must not scroll anything (iOS PWA). */
  document.querySelectorAll(".top, .bottom").forEach((bar) =>
    bar.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false }));

  /* Swipe: horizontal only, ignore when scrolling vertically */
  let sx = 0, sy = 0, dx = 0, tracking = false, locked = null;
  view.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; tracking = true; locked = null;
  }, { passive: true });
  view.addEventListener("touchmove", (e) => {
    if (!tracking) return;
    const x = e.touches[0].clientX - sx, y = e.touches[0].clientY - sy;
    if (locked === null && (Math.abs(x) > 10 || Math.abs(y) > 10)) locked = Math.abs(x) > Math.abs(y) * 1.2 ? "h" : "v";
    if (locked === "h") {
      dx = x;
      const s = view.firstElementChild;
      if (s) { s.style.transition = "none"; s.style.transform = `translateX(${dx * 0.6}px)`; s.style.opacity = 1 - Math.min(Math.abs(dx) / 600, 0.4); }
    }
  }, { passive: true });
  view.addEventListener("touchend", () => {
    if (!tracking) return;
    tracking = false;
    const s = view.firstElementChild;
    const threshold = Math.min(90, window.innerWidth * 0.22);
    if (locked === "h" && Math.abs(dx) > threshold && !((dx > 0 && idx === 0) || (dx < 0 && idx === SCREENS.length - 1))) {
      go(dx < 0 ? 1 : -1);
    } else if (s) {
      s.style.transition = ""; s.style.transform = ""; s.style.opacity = "";
    }
  });

  /* Sheets: contents and settings */
  const menuSheet = document.getElementById("menu");
  const setSheet = document.getElementById("settings");
  const scrim = document.getElementById("scrim");
  function openSheet(sh) { closeSheets(); sh.classList.add("open"); scrim.classList.add("open"); }
  function closeSheets() { document.querySelectorAll(".sheet").forEach((s) => s.classList.remove("open")); scrim.classList.remove("open"); }
  scrim.addEventListener("click", closeSheets);
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeSheets));

  document.getElementById("btn-menu").addEventListener("click", () => {
    const list = document.getElementById("toc");
    let html = "", last = "";
    SCREENS.forEach((s, i) => {
      if (s.section !== last) { html += `${last ? "</ul>" : ""}<h4>${s.section}</h4><ul>`; last = s.section; }
      html += `<li><button data-i="${i}" class="${i === idx ? "cur" : ""} ${i < idx ? "past" : ""}">${s.title}</button></li>`;
    });
    list.innerHTML = html + "</ul>";
    list.querySelectorAll("button[data-i]").forEach((b) => b.addEventListener("click", () => jump(+b.dataset.i)));
    openSheet(menuSheet);
    const cur = list.querySelector(".cur");
    if (cur) cur.scrollIntoView({ block: "center" });
  });

  document.getElementById("btn-settings").addEventListener("click", () => {
    document.getElementById("set-en").checked = settings.en;
    document.getElementById("set-wake").checked = settings.wake;
    document.getElementById("set-size").value = settings.size;
    showVersion();
    openSheet(setSheet);
  });
  async function showVersion() {
    const el = document.getElementById("version");
    let cache = "none";
    try { cache = (await caches.keys()).filter((k) => k.startsWith("umrah-v")).join(", ") || "none"; } catch (e) {}
    const probe = document.createElement("div");
    probe.style.cssText = "position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)";
    document.body.appendChild(probe);
    const cs = getComputedStyle(probe), sat = parseInt(cs.paddingTop), sab = parseInt(cs.paddingBottom);
    probe.remove();
    el.textContent = `Version ${APP_VERSION} · cache ${cache} · ` +
      `${standalone ? "app" : "browser"} ${window.innerWidth}×${window.innerHeight} / screen ${screen.width}×${screen.height}` +
      ` · body ${Math.round(document.body.getBoundingClientRect().height)} · safe ${sat}/${sab}`;
  }
  const save = () => localStorage.setItem(KEY_SET, JSON.stringify(settings));
  document.getElementById("set-en").addEventListener("change", (e) => { settings.en = e.target.checked; save(); render(); });
  document.getElementById("set-size").addEventListener("input", (e) => { settings.size = +e.target.value; save(); document.documentElement.style.setProperty("--fs", settings.size); });
  document.getElementById("set-wake").addEventListener("change", (e) => { settings.wake = e.target.checked; save(); applyWake(); });
  document.getElementById("set-reset").addEventListener("click", () => { jump(0); });
  view.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act=restart]");
    if (b) jump(0);
  });

  /* Wake lock */
  let lock = null;
  const wakeStatus = document.getElementById("wake-status");
  async function applyWake() {
    try {
      if (settings.wake && "wakeLock" in navigator) {
        if (!lock) { lock = await navigator.wakeLock.request("screen"); lock.addEventListener("release", () => (lock = null)); }
        wakeStatus.textContent = "Screen will stay on while this page is open.";
      } else {
        if (lock) { await lock.release(); lock = null; }
        wakeStatus.textContent = "wakeLock" in navigator ? "" : "Not supported on this browser. Raise your auto-lock time instead.";
      }
    } catch { wakeStatus.textContent = "Couldn't keep the screen on (battery saver?)."; }
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && settings.wake) applyWake(); });
  if (settings.wake) applyWake();

  window.addEventListener("hashchange", () => {
    const i = SCREENS.findIndex((s) => "#" + s.id === location.hash);
    if (i >= 0 && i !== idx) { idx = i; render(0); }
  });

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  render(0);
})();
