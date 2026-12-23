/**
 * Open Frontier Lab — Minimal Academic Frontend
 */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  const STORAGE_LANG = "ofl-lang";
  const STORAGE_THEME = "ofl-theme";

  let lang = localStorage.getItem(STORAGE_LANG) || "en";
  let theme =
    localStorage.getItem(STORAGE_THEME) ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light");
  let activeFilter = "all";
  let heroMode = "duplex";
  let activeDemo = "duplex";

  const duplexState = { listening: true, thinking: true, speaking: true, bargeInTimer: 0 };
  const mmState = { selectedModality: 0 };
  const rlState = { step: 3, exploreBias: "balanced" };

  const MODALITIES = [
    { label: { en: "Vision", zh: "视觉" } },
    { label: { en: "Audio", zh: "音频" } },
    { label: { en: "Video", zh: "视频" } },
    { label: { en: "3D", zh: "3D" } },
    { label: { en: "Text", zh: "文本" } }
  ];

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function t(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.en || "";
  }

  function applyTheme(next) {
    theme = next;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_THEME, theme);
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Light theme" : "Dark theme");
      btn.innerHTML =
        theme === "dark"
          ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
          : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    }
  }

  function applyLang(next) {
    lang = next;
    localStorage.setItem(STORAGE_LANG, lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.textContent = lang === "zh" ? "EN" : "中文";
      langBtn.setAttribute("aria-label", lang === "zh" ? "Switch to English" : "切换中文");
    }

    const dict = DATA.i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const path = el.getAttribute("data-i18n").split(".");
      let val = dict;
      for (const k of path) val = val && val[k];
      if (typeof val === "string") el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const path = el.getAttribute("data-i18n-html").split(".");
      let val = dict;
      for (const k of path) val = val && val[k];
      if (typeof val === "string") el.innerHTML = val;
    });

    if (document.body.dataset.page === "home") {
      renderPillars();
      renderFilters();
      renderWorks();
      renderPrinciples();
      renderDemoPanel();
    } else if (document.body.dataset.page === "project") {
      renderProjectPage();
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function openBibtexModal(title, bibtex) {
    const backdrop = document.getElementById("bibtexModal");
    if (!backdrop) return;
    document.getElementById("bibtexModalTitle").textContent = title || DATA.i18n[lang].modal.bibtexTitle;
    document.getElementById("bibtexCode").textContent = bibtex;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function closeBibtexModal() {
    const backdrop = document.getElementById("bibtexModal");
    if (!backdrop) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(DATA.i18n[lang].modal.copied);
  }

  const AREA_GLYPHS = {
    multimodal: `<svg class="area-glyph" width="44" height="20" viewBox="0 0 44 20" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><circle cx="14" cy="10" r="6.5"/><circle cx="22" cy="10" r="6.5" opacity=".7"/><circle cx="30" cy="10" r="6.5" opacity=".45"/><circle cx="22" cy="10" r="1.6" fill="var(--accent)" stroke="none"/></svg>`,
    "full-duplex": `<svg class="area-glyph" width="44" height="20" viewBox="0 0 44 20" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><path d="M2 7c4-4 8-4 12 0s8 4 12 0 8-4 16 0"/><path d="M2 13c4 4 8 4 12 0s8-4 12 0 8 4 16 0" stroke="var(--accent-sky)"/><line x1="22" y1="2" x2="22" y2="18" stroke-dasharray="1.5 2" opacity=".4"/></svg>`,
    "agent-rl": `<svg class="area-glyph" width="44" height="20" viewBox="0 0 44 20" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><circle cx="6" cy="10" r="1.8"/><path d="M7.8 10H36" stroke="var(--accent)"/><path d="M7.6 9.2 19 4.2M7.6 10.8 19 15.8M19 4.2 35 9.2" opacity=".4"/><circle cx="19" cy="4.2" r="1.4" opacity=".6"/><circle cx="19" cy="15.8" r="1.4" opacity=".6"/><circle cx="37.5" cy="10" r="2.1" fill="var(--accent)" stroke="none"/></svg>`,
    frontier: `<svg class="area-glyph" width="44" height="20" viewBox="0 0 44 20" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><path d="M8 14 22 6l14 8-14 4-14-4Z" opacity=".75"/><path d="M22 2v16M8 14l14-4 14 4" opacity=".4"/><circle cx="22" cy="6" r="1.7" fill="var(--accent)" stroke="none"/></svg>`
  };

  function renderPillars() {
    const el = document.getElementById("pillarsGrid");
    if (!el) return;
    el.innerHTML = DATA.pillars
      .map(
        (p) => `
      <article class="area-item">
        <div class="area-meta">
          <span class="area-meta-left">
            <span>${p.num}</span>
            ${AREA_GLYPHS[p.id] || ""}
          </span>
          <span>${t(p.tag)}</span>
        </div>
        <h3 class="area-title">${t(p.title)}</h3>
        <p class="area-summary">${t(p.summary)}</p>
        <ul class="area-list">
          ${p.bullets[lang].map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  function renderFilters() {
    const el = document.getElementById("worksFilters");
    if (!el) return;
    const cats = [
      { id: "all", label: DATA.i18n[lang].works.filterAll },
      { id: "multimodal", label: lang === "zh" ? "多模态" : "Multimodal" },
      { id: "full-duplex", label: lang === "zh" ? "全双工" : "Full-duplex" },
      { id: "agent-rl", label: lang === "zh" ? "强化学习" : "RL Agents" }
    ];
    el.innerHTML = cats
      .map(
        (c) =>
          `<button class="filter-pill ${activeFilter === c.id ? "active" : ""}" data-filter="${c.id}">${c.label}</button>`
      )
      .join("");
    el.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderWorks();
      });
    });
  }

  function renderWorks() {
    const el = document.getElementById("worksList");
    if (!el) return;
    const dict = DATA.i18n[lang].works;
    const items =
      activeFilter === "all"
        ? DATA.works
        : DATA.works.filter((w) => w.category === activeFilter);
    el.innerHTML = items
      .map(
        (w) => `
      <article class="work-row">
        <div class="work-meta-col">
          <span class="work-year">${w.year} · ${t(w.categoryLabel)}</span>
          <span class="work-status">${t(w.statusLabel)}</span>
        </div>
        <div>
          <h3 class="work-title">
            <a href="./project.html?id=${encodeURIComponent(w.id)}">${t(w.title)}</a>
          </h3>
          <p class="work-desc">${t(w.summary)}</p>
        </div>
        <div class="work-actions">
          <a href="./project.html?id=${encodeURIComponent(w.id)}">${dict.openPage}</a>
          <a href="${w.repo}" target="_blank" rel="noopener">${dict.repo}</a>
          <button type="button" data-cite-id="${w.id}">${dict.cite}</button>
        </div>
      </article>`
      )
      .join("");

    el.querySelectorAll("[data-cite-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = DATA.works.find((w) => w.id === btn.dataset.citeId);
        if (item) openBibtexModal(t(item.title), item.bibtex);
      });
    });
  }

  function renderPrinciples() {
    const el = document.getElementById("principlesGrid");
    if (!el) return;
    el.innerHTML = DATA.principles
      .map(
        (p) => `
      <div class="principle-item">
        <h3>${t(p.title)}</h3>
        <p>${t(p.desc)}</p>
      </div>`
      )
      .join("");
  }

  function renderDemoPanel() {
    const panel = document.getElementById("demoPanel");
    if (!panel) return;
    const zh = lang === "zh";

    if (activeDemo === "duplex") {
      panel.innerHTML = `
        <div>
          <h3>${zh ? "全双工并行信号" : "Full-duplex streams"}</h3>
          <p>${zh ? "监听、推理与输出在同一时间轴并行，支持打断接管。" : "Listening, reasoning, and output proceed concurrently with interruption handling."}</p>
          <div class="demo-controls">
            <button class="demo-ctrl-btn ${duplexState.listening ? "active" : ""}" id="toggleListen">${zh ? "输入流" : "Input"}</button>
            <button class="demo-ctrl-btn ${duplexState.thinking ? "active" : ""}" id="toggleThink">${zh ? "推理" : "Reason"}</button>
            <button class="demo-ctrl-btn ${duplexState.speaking ? "active" : ""}" id="toggleSpeak">${zh ? "输出流" : "Output"}</button>
            <button class="demo-ctrl-btn" id="triggerBarge">${zh ? "打断" : "Interrupt"}</button>
          </div>
        </div>
        <div class="demo-readout">
          ${zh ? "图 2. 概念性示意图，不代表实测延迟。" : "Fig. 2. Conceptual schematic; not empirical latency."}
        </div>`;

      panel.querySelector("#toggleListen").addEventListener("click", () => {
        duplexState.listening = !duplexState.listening;
        renderDemoPanel();
      });
      panel.querySelector("#toggleThink").addEventListener("click", () => {
        duplexState.thinking = !duplexState.thinking;
        renderDemoPanel();
      });
      panel.querySelector("#toggleSpeak").addEventListener("click", () => {
        duplexState.speaking = !duplexState.speaking;
        renderDemoPanel();
      });
      panel.querySelector("#triggerBarge").addEventListener("click", () => {
        duplexState.bargeInTimer = 140;
      });
    } else if (activeDemo === "multimodal") {
      const m = MODALITIES[mmState.selectedModality];
      panel.innerHTML = `
        <div>
          <h3>${zh ? "共享模态空间" : "Shared token space"}</h3>
          <p>${zh ? "选择模态以高亮其与共享核心及跨模态的连接。" : "Select a modality to highlight connections across the shared core."}</p>
          <div class="demo-controls">
            ${MODALITIES.map(
              (item, idx) =>
                `<button class="demo-ctrl-btn ${mmState.selectedModality === idx ? "active" : ""}" data-mod="${idx}">${t(item.label)}</button>`
            ).join("")}
          </div>
        </div>
        <div class="demo-readout">
          ${zh ? "图 3. 当前聚焦：" : "Fig. 3. Highlighted: "}${t(m.label)}
        </div>`;
      panel.querySelectorAll("[data-mod]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mmState.selectedModality = Number(btn.dataset.mod);
          renderDemoPanel();
        });
      });
    } else {
      panel.innerHTML = `
        <div>
          <h3>${zh ? "策略轨迹展开" : "Policy rollouts"}</h3>
          <p>${zh ? "比较不同探索偏好下的多步规划与验证分支。" : "Illustration of branching search under different exploration settings."}</p>
          <div class="demo-controls">
            <button class="demo-ctrl-btn ${rlState.exploreBias === "explore" ? "active" : ""}" data-bias="explore">${zh ? "探索" : "Explore"}</button>
            <button class="demo-ctrl-btn ${rlState.exploreBias === "balanced" ? "active" : ""}" data-bias="balanced">${zh ? "均衡" : "Balanced"}</button>
            <button class="demo-ctrl-btn ${rlState.exploreBias === "exploit" ? "active" : ""}" data-bias="exploit">${zh ? "利用" : "Exploit"}</button>
            <button class="demo-ctrl-btn" id="stepRollout">${zh ? "步进" : "Step"}</button>
          </div>
        </div>
        <div class="demo-readout">
          ${zh ? "图 4. 展开深度 " : "Fig. 4. Horizon "}${rlState.step + 1}/5
        </div>`;
      panel.querySelectorAll("[data-bias]").forEach((btn) => {
        btn.addEventListener("click", () => {
          rlState.exploreBias = btn.dataset.bias;
          renderDemoPanel();
        });
      });
      panel.querySelector("#stepRollout").addEventListener("click", () => {
        rlState.step = (rlState.step + 1) % 5;
        renderDemoPanel();
      });
    }
  }

  function renderProjectPage() {
    const root = document.getElementById("projectDetailRoot");
    if (!root) return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const work = DATA.works.find((w) => w.id === id) || DATA.works[0];
    const dict = DATA.i18n[lang].projectPage;
    const wDict = DATA.i18n[lang].works;

    document.title = `${t(work.title)} — Open Frontier Lab`;

    root.innerHTML = `
      <section class="project-hero">
        <div class="container">
          <a class="back-link" href="./index.html#works">${dict.back}</a>
          <div style="display:flex;gap:12px;align-items:baseline;flex-wrap:wrap;">
            <span class="work-year">${work.year} · ${t(work.categoryLabel)}</span>
            <span class="work-status">${t(work.statusLabel)}</span>
          </div>
          <h1 class="project-title">${t(work.title)}</h1>
          <p class="project-authors">${t(work.authors)}</p>
          <div class="hero-actions" style="margin-top:0;">
            <a class="btn btn-primary" href="${work.repo}" target="_blank" rel="noopener">${wDict.repo} ↗</a>
            <button class="btn btn-secondary" id="pageCiteBtn">${wDict.cite}</button>
          </div>
        </div>
      </section>
      <section class="container project-content">
        <div class="project-placeholder-visual">${dict.demoNote}</div>
        <div class="project-section">
          <h2>${dict.abstract}</h2>
          <p>${t(work.abstract)}</p>
        </div>
        <div class="project-section">
          <h2>${dict.objectives}</h2>
          <ul class="area-list" style="font-size:15px;gap:6px;">
            ${work.deliverables[lang].map((d) => `<li>${d}</li>`).join("")}
          </ul>
        </div>
        <div class="project-section">
          <h2>${dict.citation}</h2>
          <pre class="code-block">${work.bibtex}</pre>
          <div style="margin-top:12px;">
            <button class="btn btn-secondary" id="copyInlineBib">${DATA.i18n[lang].modal.copy}</button>
          </div>
        </div>
      </section>`;

    const citeBtn = document.getElementById("pageCiteBtn");
    if (citeBtn) citeBtn.addEventListener("click", () => openBibtexModal(t(work.title), work.bibtex));
    const copyInline = document.getElementById("copyInlineBib");
    if (copyInline) copyInline.addEventListener("click", () => copyText(work.bibtex));
  }

  /* ==========================================================================
     Restrained Scientific Plate Drawing (publication-figure aesthetic)
     ========================================================================== */
  function resizeCanvas(canvas) {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(240, Math.floor(rect.width));
    const h = Math.max(200, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function palette() {
    const dark = theme === "dark";
    return {
      grid: dark ? "rgba(236,234,227,0.05)" : "rgba(23,22,20,0.055)",
      axis: dark ? "rgba(236,234,227,0.22)" : "rgba(23,22,20,0.22)",
      ink: dark ? "rgba(236,234,227,0.9)" : "rgba(23,22,20,0.88)",
      muted: dark ? "rgba(168,166,158,0.72)" : "rgba(112,109,100,0.82)",
      accent: dark ? "#b6bdf8" : "#25236b",
      line2: dark ? "#84a8ff" : "#1d4ed8",
      line3: dark ? "#6cb8de" : "#1e5b88",
      wash1: dark ? "rgba(182,189,248,0.10)" : "rgba(37,35,107,0.075)",
      wash2: dark ? "rgba(132,168,255,0.09)" : "rgba(29,78,216,0.065)",
      wash3: dark ? "rgba(108,184,222,0.10)" : "rgba(30,91,136,0.07)",
      bg: dark ? "#14171c" : "#f4f2ec"
    };
  }

  function drawPlateGrid(ctx, w, h, pal) {
    ctx.save();
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    const step = 34;
    for (let x = 26; x < w - 20; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 22);
      ctx.lineTo(x, h - 24);
      ctx.stroke();
    }
    for (let y = 26; y < h - 20; y += step) {
      ctx.beginPath();
      ctx.moveTo(26, y);
      ctx.lineTo(w - 22, y);
      ctx.stroke();
    }
    // Fine reference axis hairlines with subtle Tufte tick marks
    ctx.strokeStyle = pal.axis;
    ctx.beginPath();
    ctx.moveTo(26, h - 24);
    ctx.lineTo(w - 22, h - 24);
    ctx.moveTo(26, 22);
    ctx.lineTo(26, h - 24);
    for (let x = 26; x <= w - 22; x += step) {
      ctx.moveTo(x, h - 24);
      ctx.lineTo(x, h - 20);
    }
    for (let y = 26; y <= h - 24; y += step) {
      ctx.moveTo(22, y);
      ctx.lineTo(26, y);
    }
    ctx.stroke();
    // Axis variable labels
    ctx.fillStyle = pal.muted;
    ctx.font = "italic 10.5px Newsreader, Georgia, serif";
    ctx.fillText("t", w - 18, h - 21);
    ctx.restore();
  }

  function drawDuplex(ctx, w, h, tSec, pal, compact) {
    const lanes = [
      { y: h * 0.27, label: lang === "zh" ? "输入流  x(t)" : "Input stream  x(t)", color: pal.accent, wash: pal.wash1, active: duplexState.listening, amp: compact ? 14 : 18, freq: 0.022, speed: 1.4 },
      { y: h * 0.50, label: lang === "zh" ? "内部状态  h(t)" : "Internal state  h(t)", color: pal.line2, wash: pal.wash2, active: duplexState.thinking, amp: compact ? 9 : 12, freq: 0.032, speed: 1.05 },
      { y: h * 0.72, label: lang === "zh" ? "输出流  y(t)" : "Output stream  y(t)", color: pal.line3, wash: pal.wash3, active: duplexState.speaking, amp: compact ? 14 : 18, freq: 0.025, speed: -1.25 }
    ];

    const barge = duplexState.bargeInTimer > 0;
    if (barge && !compact) {
      duplexState.bargeInTimer -= 1;
      const bx = w * 0.62;
      ctx.save();
      ctx.strokeStyle = "#9f1239";
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(bx, 28);
      ctx.lineTo(bx, h - 28);
      ctx.stroke();
      ctx.fillStyle = "#9f1239";
      ctx.font = "italic 11px Newsreader, Georgia, serif";
      ctx.fillText(lang === "zh" ? "打断" : "interrupt", bx + 6, 39);
      ctx.restore();
    }

    // Subtle vertical sample cursor linking all three concurrent streams
    const sampleX = 38 + ((w - 68) * (0.42 + Math.sin(tSec * 0.55) * 0.18));
    ctx.save();
    ctx.strokeStyle = pal.axis;
    ctx.setLineDash([2, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sampleX, 26);
    ctx.lineTo(sampleX, h - 26);
    ctx.stroke();
    ctx.restore();

    lanes.forEach((lane, idx) => {
      const scale = lane.active ? (barge && idx === 2 ? 0.18 : 1) : 0.07;
      const pts = [];
      for (let x = 36; x <= w - 28; x += 3) {
        const env = Math.sin(((x - 36) / (w - 64)) * Math.PI);
        const y =
          lane.y +
          (Math.sin(x * lane.freq + tSec * lane.speed + idx * 1.35) * 0.68 +
            Math.sin(x * lane.freq * 2.05 - tSec * 0.85) * 0.32) *
            lane.amp *
            env *
            scale;
        pts.push({ x, y });
      }

      // Painterly harmonic wash under curve
      ctx.save();
      ctx.fillStyle = lane.wash;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, lane.y);
      pts.forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.lineTo(pts[pts.length - 1].x, lane.y);
      ctx.closePath();
      ctx.fill();

      // Baseline rule
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(36, lane.y);
      ctx.lineTo(w - 28, lane.y);
      ctx.stroke();

      // Primary fine ink curve
      ctx.strokeStyle = lane.color;
      ctx.globalAlpha = lane.active ? 0.92 : 0.28;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();

      // Sample intersection ring
      const samplePt = pts.reduce((a, b) => (Math.abs(b.x - sampleX) < Math.abs(a.x - sampleX) ? b : a));
      ctx.globalAlpha = lane.active ? 1 : 0.35;
      ctx.fillStyle = pal.bg;
      ctx.strokeStyle = lane.color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(samplePt.x, samplePt.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Italic serif variable label
      ctx.globalAlpha = 1;
      ctx.fillStyle = pal.muted;
      ctx.font = "italic 11.5px Newsreader, Georgia, serif";
      ctx.fillText(lane.label, 38, lane.y - (compact ? 18 : 22));
      ctx.restore();
    });
  }

  function drawMultimodal(ctx, w, h, tSec, pal, focusIdx) {
    const cx = w / 2;
    const cy = h * 0.49;
    const r = Math.min(w, h) * 0.29;
    const nodes = MODALITIES.map((m, i) => {
      const a = (i / MODALITIES.length) * Math.PI * 2 - Math.PI / 2;
      return { ...m, x: cx + Math.cos(a) * r * 1.18, y: cy + Math.sin(a) * r * 0.94 };
    });

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const active = i === focusIdx || j === focusIdx;
        ctx.save();
        ctx.strokeStyle = active ? pal.line2 : pal.axis;
        ctx.globalAlpha = active ? 0.5 : 0.22;
        ctx.lineWidth = active ? 1.2 : 0.8;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }

    nodes.forEach((n, i) => {
      const active = i === focusIdx;
      ctx.save();
      ctx.strokeStyle = active ? pal.accent : pal.axis;
      ctx.lineWidth = active ? 1.5 : 0.9;
      ctx.beginPath();
      ctx.moveTo(n.x, n.y);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      ctx.fillStyle = active ? pal.accent : pal.bg;
      ctx.strokeStyle = active ? pal.accent : pal.ink;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(n.x, n.y, active ? 6 : 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = active ? pal.ink : pal.muted;
      ctx.font = `${active ? "italic 500" : "italic"} 12px Newsreader, Georgia, serif`;
      ctx.textAlign = "center";
      ctx.fillText(t(n.label), n.x, n.y - 12);
      ctx.restore();
    });

    // Shared representation center
    ctx.save();
    ctx.fillStyle = pal.bg;
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, 10 + Math.sin(tSec * 1.4) * 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pal.ink;
    ctx.font = "italic 11.5px Newsreader, Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(lang === "zh" ? "共享表征" : "shared space", cx, cy + 26);
    ctx.restore();
  }

  function drawAgent(ctx, w, h, tSec, pal, maxDepth, bias) {
    const labels = lang === "zh"
      ? ["观察", "规划", "行动", "验证", "奖励"]
      : ["obs", "plan", "act", "verify", "reward"];
    const padX = Math.max(46, w * 0.1);
    const spanX = (w - padX * 2) / 4;
    const midY = h * 0.5;
    const spread = bias === "explore" ? 1.15 : bias === "exploit" ? 0.6 : 0.88;

    const layers = [
      [{ y: midY, best: true }],
      [{ y: midY - 54 * spread }, { y: midY, best: true }, { y: midY + 54 * spread }],
      [{ y: midY - 72 * spread }, { y: midY - 22 * spread, best: true }, { y: midY + 26 * spread }, { y: midY + 70 * spread }],
      [{ y: midY - 48 * spread }, { y: midY - 4 * spread, best: true }, { y: midY + 46 * spread }],
      [{ y: midY - 30 * spread }, { y: midY + 2 * spread, best: true }]
    ];

    ctx.save();
    ctx.fillStyle = pal.muted;
    ctx.font = "italic 11.5px Newsreader, Georgia, serif";
    ctx.textAlign = "center";
    labels.forEach((lbl, i) => ctx.fillText(lbl, padX + i * spanX, 34));
    ctx.restore();

    for (let l = 0; l < Math.min(maxDepth, 4); l++) {
      const x1 = padX + l * spanX;
      const x2 = padX + (l + 1) * spanX;
      layers[l].forEach((a) => {
        layers[l + 1].forEach((b) => {
          if (Math.abs(a.y - b.y) > 84 * spread && !(a.best && b.best)) return;
          const best = a.best && b.best;
          ctx.save();
          ctx.strokeStyle = best ? pal.accent : pal.axis;
          ctx.globalAlpha = best ? 0.92 : 0.35;
          ctx.lineWidth = best ? 1.7 : 0.9;
          ctx.beginPath();
          ctx.moveTo(x1, a.y);
          ctx.bezierCurveTo((x1 + x2) / 2, a.y, (x1 + x2) / 2, b.y, x2, b.y);
          ctx.stroke();
          ctx.restore();
        });
      });
    }

    for (let l = 0; l <= Math.min(maxDepth, 4); l++) {
      const x = padX + l * spanX;
      layers[l].forEach((n) => {
        ctx.save();
        ctx.fillStyle = n.best ? pal.accent : pal.bg;
        ctx.strokeStyle = n.best ? pal.accent : pal.ink;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x, n.y, n.best ? 4.8 : 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });
    }
  }

  function startCanvases() {
    const heroCanvas = document.getElementById("heroCanvas");
    const demoCanvas = document.getElementById("demoCanvas");
    if (!heroCanvas && !demoCanvas) return;

    const start = performance.now();
    function frame(now) {
      const tSec = reducedMotion ? 1.1 : (now - start) / 1000;
      const pal = palette();

      if (heroCanvas) {
        const { ctx, w, h } = resizeCanvas(heroCanvas);
        ctx.clearRect(0, 0, w, h);
        drawPlateGrid(ctx, w, h, pal);
        if (heroMode === "duplex") drawDuplex(ctx, w, h, tSec, pal, true);
        else if (heroMode === "multimodal") drawMultimodal(ctx, w, h, tSec, pal, 0);
        else drawAgent(ctx, w, h, tSec, pal, 4, "balanced");
      }

      if (demoCanvas) {
        const { ctx, w, h } = resizeCanvas(demoCanvas);
        ctx.clearRect(0, 0, w, h);
        drawPlateGrid(ctx, w, h, pal);
        if (activeDemo === "duplex") drawDuplex(ctx, w, h, tSec, pal, false);
        else if (activeDemo === "multimodal") drawMultimodal(ctx, w, h, tSec, pal, mmState.selectedModality);
        else drawAgent(ctx, w, h, tSec, pal, rlState.step, rlState.exploreBias);
      }

      if (!reducedMotion) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    function onScroll() {
      if (!sections.length) return;
      let current = "";
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 32) {
        current = sections[sections.length - 1].id;
      } else {
        for (const s of sections) {
          if (window.scrollY >= s.offsetTop - 200) current = s.id;
        }
      }
      links.forEach((a) => a.classList.toggle("active", current && a.getAttribute("href") === `#${current}`));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function wireEvents() {
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) themeBtn.addEventListener("click", () => applyTheme(theme === "dark" ? "light" : "dark"));

    const langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));

    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
      navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));
    }

    document.querySelectorAll("[data-hero-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        heroMode = btn.dataset.heroMode;
        document.querySelectorAll("[data-hero-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    document.querySelectorAll("[data-demo-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDemo = btn.dataset.demoTab;
        document.querySelectorAll("[data-demo-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        renderDemoPanel();
      });
    });

    const labCiteBtn = document.getElementById("labCiteBtn");
    if (labCiteBtn) labCiteBtn.addEventListener("click", () => openBibtexModal("Open Frontier Lab", DATA.labBibtex));

    const modalClose = document.getElementById("bibtexClose");
    const modalCopy = document.getElementById("bibtexCopy");
    const backdrop = document.getElementById("bibtexModal");
    if (modalClose) modalClose.addEventListener("click", closeBibtexModal);
    if (modalCopy) modalCopy.addEventListener("click", () => copyText(document.getElementById("bibtexCode").textContent));
    if (backdrop) backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeBibtexModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeBibtexModal(); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(theme);
    wireEvents();
    applyLang(lang);
    initScrollSpy();
    startCanvases();
  });
})();
