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

  function renderPillars() {
    const el = document.getElementById("pillarsGrid");
    if (!el) return;
    el.innerHTML = DATA.pillars
      .map(
        (p) => `
      <article class="area-item">
        <div class="area-meta">
          <span>${p.num}</span>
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
      grid: dark ? "rgba(236,235,230,0.06)" : "rgba(22,22,20,0.06)",
      axis: dark ? "rgba(236,235,230,0.22)" : "rgba(22,22,20,0.2)",
      ink: dark ? "rgba(236,235,230,0.88)" : "rgba(22,22,20,0.86)",
      muted: dark ? "rgba(167,166,160,0.68)" : "rgba(108,106,99,0.78)",
      accent: dark ? "#b4bbf8" : "#272566",
      line2: dark ? "#7ea6ff" : "#1d4ed8",
      line3: dark ? "#5ec0eb" : "#0369a1",
      bg: dark ? "#15181d" : "#f4f3ee"
    };
  }

  function drawPlateGrid(ctx, w, h, pal) {
    ctx.save();
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    const step = 36;
    for (let x = step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    // Fine reference axis hairlines
    ctx.strokeStyle = pal.axis;
    ctx.beginPath();
    ctx.moveTo(22, h - 22);
    ctx.lineTo(w - 22, h - 22);
    ctx.moveTo(22, 22);
    ctx.lineTo(22, h - 22);
    ctx.stroke();
    ctx.restore();
  }

  function drawDuplex(ctx, w, h, tSec, pal, compact) {
    const lanes = [
      { y: h * 0.28, label: lang === "zh" ? "输入流" : "Input stream", color: pal.accent, active: duplexState.listening, amp: compact ? 13 : 16, freq: 0.022, speed: 1.5 },
      { y: h * 0.50, label: lang === "zh" ? "内部状态" : "Internal state", color: pal.line2, active: duplexState.thinking, amp: compact ? 8 : 11, freq: 0.032, speed: 1.1 },
      { y: h * 0.72, label: lang === "zh" ? "输出流" : "Output stream", color: pal.line3, active: duplexState.speaking, amp: compact ? 13 : 16, freq: 0.025, speed: -1.3 }
    ];

    const barge = duplexState.bargeInTimer > 0;
    if (barge && !compact) {
      duplexState.bargeInTimer -= 1;
      const bx = w * 0.62;
      ctx.save();
      ctx.strokeStyle = "#b91c1c";
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(bx, 28);
      ctx.lineTo(bx, h - 28);
      ctx.stroke();
      ctx.fillStyle = "#b91c1c";
      ctx.font = "italic 11px Newsreader, Georgia, serif";
      ctx.fillText(lang === "zh" ? "打断" : "interrupt", bx + 6, 38);
      ctx.restore();
    }

    lanes.forEach((lane, idx) => {
      ctx.save();
      // Baseline rule
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(34, lane.y);
      ctx.lineTo(w - 28, lane.y);
      ctx.stroke();

      const scale = lane.active ? (barge && idx === 2 ? 0.2 : 1) : 0.08;
      ctx.strokeStyle = lane.color;
      ctx.globalAlpha = lane.active ? 0.88 : 0.28;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 34; x <= w - 28; x += 3) {
        const env = Math.sin(((x - 34) / (w - 62)) * Math.PI);
        const y =
          lane.y +
          (Math.sin(x * lane.freq + tSec * lane.speed + idx * 1.3) * 0.7 +
            Math.sin(x * lane.freq * 2 - tSec * 0.9) * 0.3) *
            lane.amp *
            env *
            scale;
        if (x === 34) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.fillStyle = pal.muted;
      ctx.font = "italic 11.5px Newsreader, Georgia, serif";
      ctx.fillText(lane.label, 36, lane.y - (compact ? 17 : 20));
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
