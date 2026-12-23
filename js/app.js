/**
 * Open Frontier Lab — Interactive Frontend Logic
 * Handles:
 * - Bilingual EN / ZH switching (persisted in localStorage)
 * - Light / Dark theme switching (respects OS preference + localStorage)
 * - Works filter grid & BibTeX modal
 * - Hero interactive 60° geometric signal canvas
 * - Interactive Concept Demo Stage (3 live client-side visualizers)
 * - Project detail page rendering (`project.html?id=...`)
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
  let heroMode = "duplex"; // multimodal | duplex | agent
  let activeDemo = "duplex"; // duplex | multimodal | agent

  // Demo interactive states
  const duplexState = {
    listening: true,
    thinking: true,
    speaking: true,
    bargeInTimer: 0
  };
  const mmState = {
    selectedModality: 0 // 0=Vision, 1=Audio, 2=Video, 3=3D, 4=Text
  };
  const rlState = {
    step: 2,
    exploreBias: "balanced" // balanced | explore | exploit
  };

  const MODALITIES = [
    { id: "vision", label: { en: "Vision", zh: "视觉" }, color: "#4338ca" },
    { id: "audio", label: { en: "Audio", zh: "音频" }, color: "#0284c7" },
    { id: "video", label: { en: "Video", zh: "视频" }, color: "#1d4ed8" },
    { id: "3d", label: { en: "3D / Spatial", zh: "3D / 空间" }, color: "#6366f1" },
    { id: "text", label: { en: "Language", zh: "语言" }, color: "#0ea5e9" }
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
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.innerHTML =
        theme === "dark"
          ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
          : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    }
  }

  function applyLang(next) {
    lang = next;
    localStorage.setItem(STORAGE_LANG, lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.textContent = lang === "zh" ? "EN" : "中文";
      langBtn.setAttribute("aria-label", lang === "zh" ? "Switch to English" : "切换为中文");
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
      renderRoles();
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
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2100);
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

  /* ==========================================================================
     Home page renderers
     ========================================================================== */
  const PILLAR_MOTIFS = {
    multimodal: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9.5" cy="9.5" r="4.5"/><circle cx="14.5" cy="9.5" r="4.5" opacity=".75"/><circle cx="12" cy="14" r="4.5" opacity=".55"/><circle cx="12" cy="11" r="1.4" fill="currentColor" stroke="none"/></svg>`,
    "full-duplex": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M3 9c2.5-3 5-3 7.5 0s5 3 7.5 0 2.5-2 3-1.5"/><path d="M3 15c2.5 3 5 3 7.5 0s5-3 7.5 0 2.5 2 3 1.5" stroke="#0284c7"/><line x1="12" y1="4" x2="12" y2="20" stroke-dasharray="2 2" opacity=".45"/></svg>`,
    "agent-rl": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="6.5" r="2" opacity=".55"/><circle cx="12" cy="17.5" r="2" opacity=".55"/><circle cx="19" cy="12" r="2.2" fill="#0284c7" stroke="#0284c7"/><path d="M7 12h9.5"/><path d="M6.8 10.6 10.3 7.8M6.8 13.4l3.5 2.8" opacity=".55"/></svg>`,
    frontier: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5 12 3"/><path d="M12 12 20 7.5M12 12 4 7.5M12 12v9" opacity=".65"/></svg>`
  };

  function renderPillars() {
    const el = document.getElementById("pillarsGrid");
    if (!el) return;
    el.innerHTML = DATA.pillars
      .map(
        (p) => `
      <article class="pillar-card reveal visible">
        <div class="pillar-top">
          <div class="pillar-head-meta">
            <span class="pillar-motif">${PILLAR_MOTIFS[p.id] || ""}</span>
            <span class="pillar-num">${p.num}</span>
          </div>
          <span class="pillar-tag">${t(p.tag)}</span>
        </div>
        <h3 class="pillar-title">${t(p.title)}</h3>
        <p class="pillar-summary">${t(p.summary)}</p>
        <ul class="pillar-list">
          ${p.bullets[lang].map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
    bindSpotlight(el);
  }

  function renderFilters() {
    const el = document.getElementById("worksFilters");
    if (!el) return;
    const cats = [
      { id: "all", label: DATA.i18n[lang].works.filterAll },
      { id: "multimodal", label: lang === "zh" ? "多模态" : "Multimodal" },
      { id: "full-duplex", label: lang === "zh" ? "全双工" : "Full-Duplex" },
      { id: "agent-rl", label: "Agent & RL" }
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
      <article class="work-card">
        <div class="work-meta-col">
          <span class="work-year">${w.year} · ${t(w.categoryLabel)}</span>
          <span class="status-badge status-${w.status}">${t(w.statusLabel)}</span>
        </div>
        <div>
          <h3 class="work-title">
            <a href="./project.html?id=${encodeURIComponent(w.id)}">${t(w.title)}</a>
          </h3>
          <p class="work-desc">${t(w.summary)}</p>
          <div class="work-tags">
            ${w.tags.map((tag) => `<span class="tag">#${tag}</span>`).join("")}
          </div>
        </div>
        <div class="work-actions">
          <a class="chip-link" href="./project.html?id=${encodeURIComponent(w.id)}">${dict.openPage} ↗</a>
          <a class="chip-link" href="${w.repo}" target="_blank" rel="noopener">${dict.repo}</a>
          <button class="chip-link" data-cite-id="${w.id}">${dict.cite}</button>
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
    bindSpotlight(el);
  }

  function bindSpotlight(container) {
    if (!container) return;
    container.querySelectorAll(".pillar-card, .work-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  function initScrollProgressAndSpy() {
    const bar = document.getElementById("scrollProgress");
    const links = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    function onScroll() {
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        bar.style.width = `${pct}%`;
      }
      if (sections.length) {
        let current = sections[0].id;
        const atBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 32;
        if (atBottom) {
          current = sections[sections.length - 1].id;
        } else {
          for (const s of sections) {
            if (window.scrollY >= s.offsetTop - 180) current = s.id;
          }
        }
        links.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === `#${current}`)
        );
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function renderPrinciples() {
    const el = document.getElementById("principlesGrid");
    if (!el) return;
    el.innerHTML = DATA.principles
      .map(
        (p) => `
      <div class="principle-card">
        <span class="principle-num">${p.num}</span>
        <h3>${t(p.title)}</h3>
        <p>${t(p.desc)}</p>
      </div>`
      )
      .join("");
  }

  function renderAssets() {
    const el = document.getElementById("assetsGrid");
    if (!el) return;
    el.innerHTML = DATA.assets
      .map(
        (a) => `
      <a class="asset-card" href="${a.file}" target="_blank" rel="noopener">
        <div class="asset-preview ${a.checker ? "checker" : ""}">
          <img src="${a.file}" alt="${t(a.name)}" loading="lazy" />
        </div>
        <div class="asset-info">
          <span class="asset-name">${t(a.name)}</span>
          <span class="asset-spec">${a.spec}</span>
        </div>
      </a>`
      )
      .join("");
  }

  function renderRoles() {
    const el = document.getElementById("joinRoles");
    if (!el) return;
    el.innerHTML = DATA.i18n[lang].join.roles
      .map((r) => `<span class="tag">${r}</span>`)
      .join("");
  }

  /* ==========================================================================
     Demo panel controls & descriptions
     ========================================================================== */
  function renderDemoPanel() {
    const panel = document.getElementById("demoPanel");
    if (!panel) return;
    const zh = lang === "zh";

    if (activeDemo === "duplex") {
      panel.innerHTML = `
        <div>
          <h3>${zh ? "全模态全双工并行信号流" : "Omni-modal Full-duplex Streams"}</h3>
          <p>${
            zh
              ? "与传统“说完→等待→回复”不同，全双工系统在同一时间轴上并行处理输入感知、内部推理与流式输出，并支持实时打断（Barge-in）平滑接管。"
              : "Unlike strict turn-based pipelines, full-duplex models run perception, internal reasoning, and streaming output concurrently—supporting natural barge-in recovery."
          }</p>
          <div class="demo-controls">
            <button class="demo-ctrl-btn ${duplexState.listening ? "active" : ""}" id="toggleListen">${zh ? "监听 / 观察" : "Listen / Observe"}</button>
            <button class="demo-ctrl-btn ${duplexState.thinking ? "active" : ""}" id="toggleThink">${zh ? "并行推理" : "Reason"}</button>
            <button class="demo-ctrl-btn ${duplexState.speaking ? "active" : ""}" id="toggleSpeak">${zh ? "流式输出" : "Speak"}</button>
            <button class="demo-ctrl-btn" id="triggerBarge">${zh ? "模拟打断 (Barge-in)" : "Trigger Barge-in"}</button>
          </div>
        </div>
        <div class="demo-readout">
          ${zh ? "状态：" : "STATE: "}${duplexState.bargeInTimer > 0 ? (zh ? "正在处理实时打断并重置输出流" : "Barge-in detected · yielding output stream") : zh ? "双向并发活跃中" : "Bidirectional parallel streaming"}<br/>
          ${zh ? "说明：本图仅为概念信号可视化，非模型实测延迟。" : "NOTE: Conceptual signal visualization (no live model inference)."}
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
        renderDemoPanel();
        setTimeout(() => renderDemoPanel(), 2200);
      });
    } else if (activeDemo === "multimodal") {
      const m = MODALITIES[mmState.selectedModality];
      panel.innerHTML = `
        <div>
          <h3>${zh ? "统一多模态表征与跨模态注意" : "Unified Multimodal Token Space"}</h3>
          <p>${
            zh
              ? "点击不同模态，观察视觉、音频、视频、3D 与语言如何映射到统一的潜在核心，并建立密集的跨模态双向注意力连接。"
              : "Select a modality to highlight how vision, audio, video, 3D, and language project into a shared latent core with bidirectional cross-modal attention."
          }</p>
          <div class="demo-controls">
            ${MODALITIES.map(
              (item, idx) =>
                `<button class="demo-ctrl-btn ${mmState.selectedModality === idx ? "active" : ""}" data-mod="${idx}">${t(item.label)}</button>`
            ).join("")}
          </div>
        </div>
        <div class="demo-readout">
          ${zh ? "当前锚定模态：" : "FOCUS MODALITY: "}${t(m.label)}<br/>
          ${zh ? "路径：模态编码 → 统一 Token 空间 → 原生理解 / 生成" : "PATH: Modality stream → Shared token core → Understanding / Generation"}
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
          <h3>${zh ? "Agent × RL 长程轨迹搜索树" : "Agent × RL Trajectory Explorer"}</h3>
          <p>${
            zh
              ? "展示智能体在动态环境中执行“观察 → 规划 → 工具调用 → 验证 → 奖励回传”的多分支探索过程，以及不同探索策略对路径分布的影响。"
              : "Visualizes branching rollouts across Observe → Plan → Tool → Verify → Reward, showing how exploration policy shapes trajectory coverage."
          }</p>
          <div class="demo-controls">
            <button class="demo-ctrl-btn ${rlState.exploreBias === "explore" ? "active" : ""}" data-bias="explore">${zh ? "高探索" : "Explore"}</button>
            <button class="demo-ctrl-btn ${rlState.exploreBias === "balanced" ? "active" : ""}" data-bias="balanced">${zh ? "均衡策略" : "Balanced"}</button>
            <button class="demo-ctrl-btn ${rlState.exploreBias === "exploit" ? "active" : ""}" data-bias="exploit">${zh ? "高利用" : "Exploit"}</button>
            <button class="demo-ctrl-btn" id="stepRollout">${zh ? "推进展开步骤" : "Advance Horizon"}</button>
          </div>
        </div>
        <div class="demo-readout">
          ${zh ? "策略偏好：" : "POLICY BIAS: "}${rlState.exploreBias.toUpperCase()} · ${zh ? "展开深度：" : "HORIZON: "}${rlState.step + 1}/5<br/>
          ${zh ? "说明：概念性轨迹拓扑演示，非真实训练日志。" : "NOTE: Illustrative rollout topology (not real training logs)."}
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

  /* ==========================================================================
     Project detail page renderer
     ========================================================================== */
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
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <span class="status-badge status-${work.status}">${t(work.statusLabel)}</span>
            <span class="work-year">${work.year} · ${t(work.categoryLabel)}</span>
          </div>
          <h1 class="project-title">${t(work.title)}</h1>
          <p class="project-authors">${t(work.authors)}</p>
          <div class="hero-actions" style="margin-top:0;">
            <a class="btn btn-primary" href="${work.repo}" target="_blank" rel="noopener">${wDict.repo} ↗</a>
            <a class="btn btn-secondary" href="./index.html${work.demoAnchor || "#demos"}">${lang === "zh" ? "概念 Demo 台" : "Concept Demo Stage"}</a>
            <button class="btn btn-secondary" id="pageCiteBtn">${wDict.cite} (BibTeX)</button>
          </div>
        </div>
      </section>
      <section class="container project-content">
        <div class="project-placeholder-visual">
          <img src="./assets/open-frontier-lab-icon.svg" alt="Open Frontier Lab" width="56" style="margin:0 auto 14px;" />
          <p style="margin:0 auto;max-width:540px;font-size:14px;">${dict.demoNote}</p>
        </div>
        <div class="project-section">
          <h2>${dict.abstract}</h2>
          <p>${t(work.abstract)}</p>
        </div>
        <div class="project-section">
          <h2>${dict.objectives}</h2>
          <ul class="pillar-list" style="font-size:15px;">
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
     Canvases (Hero Motif + Interactive Demo Stage)
     ========================================================================== */
  function resizeCanvas(canvas) {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(220, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function getCanvasPalette() {
    const dark = theme === "dark";
    return {
      grid: dark ? "rgba(243,242,237,0.055)" : "rgba(20,20,19,0.055)",
      ink: dark ? "rgba(243,242,237,0.9)" : "rgba(20,20,19,0.88)",
      muted: dark ? "rgba(169,168,162,0.72)" : "rgba(74,73,69,0.72)",
      indigo: dark ? "#9aa5ff" : "#3730a3",
      cobalt: dark ? "#60a5fa" : "#1d4ed8",
      sky: dark ? "#38bdf8" : "#0284c7",
      beamAlpha: dark ? 0.11 : 0.085
    };
  }

  function drawGrid(ctx, w, h, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    const step = 34;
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
    ctx.restore();
  }

  function drawSlantedBeams(ctx, w, h, tSec, pal) {
    ctx.save();
    const grad = ctx.createLinearGradient(0, h, w, 0);
    grad.addColorStop(0, `rgba(30,27,75,${pal.beamAlpha})`);
    grad.addColorStop(0.5, `rgba(67,56,202,${pal.beamAlpha})`);
    grad.addColorStop(1, `rgba(2,132,199,${pal.beamAlpha * 1.15})`);
    ctx.fillStyle = grad;

    const shift = Math.sin(tSec * 0.45) * 14;
    // Echo logo's 60° slash geometry
    ctx.beginPath();
    ctx.moveTo(w * 0.30 + shift, 0);
    ctx.lineTo(w * 0.39 + shift, 0);
    ctx.lineTo(w * 0.14 + shift, h);
    ctx.lineTo(w * 0.05 + shift, h);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(w * 0.46 - shift * 0.4, h * 0.24);
    ctx.lineTo(w * 0.86 - shift * 0.4, h * 0.24);
    ctx.lineTo(w * 0.78 - shift * 0.4, h * 0.37);
    ctx.lineTo(w * 0.38 - shift * 0.4, h * 0.37);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(w * 0.37 + shift * 0.3, h * 0.50);
    ctx.lineTo(w * 0.78 + shift * 0.3, h * 0.50);
    ctx.lineTo(w * 0.70 + shift * 0.3, h * 0.63);
    ctx.lineTo(w * 0.29 + shift * 0.3, h * 0.63);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawDuplexScene(ctx, w, h, tSec, pal, compact) {
    const cx = w / 2;
    const lanes = [
      { y: h * 0.30, label: lang === "zh" ? "输入流 · 听 / 看" : "INPUT · LISTEN / SEE", color: pal.indigo, active: duplexState.listening, amp: compact ? 16 : 22, freq: 0.022, speed: 2.3 },
      { y: h * 0.50, label: lang === "zh" ? "潜在推理状态" : "LATENT REASONING", color: pal.cobalt, active: duplexState.thinking, amp: compact ? 10 : 14, freq: 0.036, speed: 1.7 },
      { y: h * 0.70, label: lang === "zh" ? "输出流 · 表达 / 动作" : "OUTPUT · SPEAK / ACT", color: pal.sky, active: duplexState.speaking, amp: compact ? 16 : 22, freq: 0.026, speed: -2.0 }
    ];

    const barge = duplexState.bargeInTimer > 0;
    if (barge && !compact) {
      duplexState.bargeInTimer -= 1;
      // Vertical interruption marker
      ctx.save();
      ctx.strokeStyle = "#ef4444";
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      const bx = w * 0.64;
      ctx.beginPath();
      ctx.moveTo(bx, h * 0.14);
      ctx.lineTo(bx, h * 0.84);
      ctx.stroke();
      ctx.fillStyle = "#ef4444";
      ctx.font = "500 10px JetBrains Mono, monospace";
      ctx.fillText(lang === "zh" ? "打断事件 (BARGE-IN)" : "BARGE-IN EVENT", bx - 52, h * 0.11);
      ctx.restore();
    }

    lanes.forEach((lane, idx) => {
      ctx.save();
      const scale = lane.active ? (barge && idx === 2 ? 0.25 : 1) : 0.12;
      ctx.strokeStyle = lane.color;
      ctx.globalAlpha = lane.active ? 0.92 : 0.3;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 22; x <= w - 22; x += 3) {
        const env = Math.sin(((x - 22) / (w - 44)) * Math.PI);
        const wave =
          Math.sin(x * lane.freq + tSec * lane.speed + idx * 1.4) * 0.65 +
          Math.sin(x * lane.freq * 2.1 - tSec * lane.speed * 1.3) * 0.35;
        const y = lane.y + wave * lane.amp * env * scale;
        if (x === 22) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Secondary ghost echo
      ctx.globalAlpha = lane.active ? 0.22 : 0.08;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let x = 22; x <= w - 22; x += 4) {
        const env = Math.sin(((x - 22) / (w - 44)) * Math.PI);
        const wave = Math.sin(x * lane.freq + tSec * lane.speed + 0.9 + idx);
        const y = lane.y + wave * (lane.amp * 1.25) * env * scale;
        if (x === 22) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (!compact) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = pal.muted;
        ctx.font = "500 10.5px JetBrains Mono, monospace";
        ctx.fillText(lane.label, 24, lane.y - 24);
      }
      ctx.restore();
    });

    // Time cursor
    const pulseX = cx + Math.sin(tSec * 0.9) * (w * 0.24);
    ctx.save();
    ctx.strokeStyle = pal.muted;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pulseX, h * 0.16);
    ctx.lineTo(pulseX, h * 0.84);
    ctx.stroke();
    ctx.restore();
  }

  function drawMultimodalScene(ctx, w, h, tSec, pal, focusIdx) {
    const cx = w / 2;
    const cy = h * 0.48;
    const r = Math.min(w, h) * 0.30;

    const nodes = MODALITIES.map((m, i) => {
      const angle = (i / MODALITIES.length) * Math.PI * 2 - Math.PI / 2 + Math.sin(tSec * 0.35 + i) * 0.04;
      return {
        ...m,
        x: cx + Math.cos(angle) * r * 1.15,
        y: cy + Math.sin(angle) * r * 0.92
      };
    });

    // Cross-modal bridges
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const isFocus = i === focusIdx || j === focusIdx;
        ctx.save();
        ctx.strokeStyle = isFocus ? pal.sky : pal.muted;
        ctx.globalAlpha = isFocus ? 0.52 : 0.14;
        ctx.lineWidth = isFocus ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Traveling pulses to shared core
    nodes.forEach((n, i) => {
      const isFocus = i === focusIdx;
      ctx.save();
      ctx.strokeStyle = isFocus ? n.color : pal.indigo;
      ctx.globalAlpha = isFocus ? 0.85 : 0.28;
      ctx.lineWidth = isFocus ? 2.4 : 1.2;
      ctx.beginPath();
      ctx.moveTo(n.x, n.y);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      const prog = ((tSec * 0.45 + i * 0.23) % 1);
      const px = n.x + (cx - n.x) * prog;
      const py = n.y + (cy - n.y) * prog;
      ctx.globalAlpha = isFocus ? 1 : 0.5;
      ctx.fillStyle = isFocus ? pal.sky : n.color;
      ctx.beginPath();
      ctx.arc(px, py, isFocus ? 4 : 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Shared latent core
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34);
    grad.addColorStop(0, pal.sky);
    grad.addColorStop(1, "rgba(67,56,202,0.08)");
    ctx.save();
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 34 + Math.sin(tSec * 2) * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal.indigo;
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal.ink;
    ctx.font = "600 10px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    ctx.fillText(lang === "zh" ? "统一核心" : "SHARED CORE", cx, cy + 50);
    ctx.restore();

    // Modality nodes
    nodes.forEach((n, i) => {
      const isFocus = i === focusIdx;
      ctx.save();
      ctx.fillStyle = isFocus ? n.color : theme === "dark" ? "#1e293b" : "#ffffff";
      ctx.strokeStyle = isFocus ? pal.sky : n.color;
      ctx.lineWidth = isFocus ? 2.5 : 1.6;
      ctx.beginPath();
      ctx.arc(n.x, n.y, isFocus ? 11 : 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.ink;
      ctx.font = `${isFocus ? "600" : "500"} 11px JetBrains Mono, monospace`;
      ctx.textAlign = "center";
      ctx.fillText(t(n.label), n.x, n.y - 16);
      ctx.restore();
    });
  }

  function drawAgentScene(ctx, w, h, tSec, pal, maxDepth, bias) {
    const stages = lang === "zh"
      ? ["观察", "规划", "工具", "验证", "奖励"]
      : ["OBS", "PLAN", "TOOL", "VERIFY", "REWARD"];
    const padX = Math.max(40, w * 0.08);
    const spanX = (w - padX * 2) / 4;
    const midY = h * 0.48;

    const spread = bias === "explore" ? 1.2 : bias === "exploit" ? 0.58 : 0.9;

    const layers = [
      [{ y: midY, best: true }],
      [
        { y: midY - 62 * spread, best: false },
        { y: midY + 4 * spread, best: true },
        { y: midY + 64 * spread, best: false }
      ],
      [
        { y: midY - 82 * spread, best: false },
        { y: midY - 26 * spread, best: true },
        { y: midY + 28 * spread, best: false },
        { y: midY + 80 * spread, best: false }
      ],
      [
        { y: midY - 58 * spread, best: false },
        { y: midY - 6 * spread, best: true },
        { y: midY + 52 * spread, best: false }
      ],
      [
        { y: midY - 38 * spread, best: false },
        { y: midY + 4 * spread, best: true }
      ]
    ];

    // Draw stage labels
    ctx.save();
    ctx.font = "500 10px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    ctx.fillStyle = pal.muted;
    stages.forEach((s, i) => {
      ctx.fillText(s, padX + i * spanX, h * 0.14);
    });
    ctx.restore();

    // Draw edges up to maxDepth
    for (let l = 0; l < Math.min(maxDepth, 4); l++) {
      const x1 = padX + l * spanX;
      const x2 = padX + (l + 1) * spanX;
      layers[l].forEach((n1) => {
        layers[l + 1].forEach((n2) => {
          const dist = Math.abs(n1.y - n2.y);
          if (dist > 95 * spread && !(n1.best && n2.best)) return;
          const isBest = n1.best && n2.best;
          ctx.save();
          ctx.strokeStyle = isBest ? pal.sky : pal.muted;
          ctx.globalAlpha = isBest ? 0.92 : 0.22;
          ctx.lineWidth = isBest ? 2.6 : 1.1;
          ctx.beginPath();
          ctx.moveTo(x1, n1.y);
          ctx.bezierCurveTo((x1 + x2) / 2, n1.y, (x1 + x2) / 2, n2.y, x2, n2.y);
          ctx.stroke();

          if (isBest) {
            const p = (tSec * 0.7 + l * 0.25) % 1;
            const px = x1 + (x2 - x1) * p;
            const py = n1.y + (n2.y - n1.y) * p;
            ctx.fillStyle = pal.sky;
            ctx.beginPath();
            ctx.arc(px, py, 3.8, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        });
      });
    }

    // Draw nodes up to maxDepth
    for (let l = 0; l <= Math.min(maxDepth, 4); l++) {
      const x = padX + l * spanX;
      layers[l].forEach((n) => {
        ctx.save();
        ctx.fillStyle = n.best ? pal.indigo : theme === "dark" ? "#1e293b" : "#ffffff";
        ctx.strokeStyle = n.best ? pal.sky : pal.muted;
        ctx.lineWidth = n.best ? 2.4 : 1.4;
        ctx.beginPath();
        ctx.arc(x, n.y, n.best ? 7.5 : 5, 0, Math.PI * 2);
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

    let start = performance.now();
    function frame(now) {
      const tSec = reducedMotion ? 1.2 : (now - start) / 1000;
      const pal = getCanvasPalette();

      if (heroCanvas) {
        const { ctx, w, h } = resizeCanvas(heroCanvas);
        ctx.clearRect(0, 0, w, h);
        drawGrid(ctx, w, h, pal.grid);
        drawSlantedBeams(ctx, w, h, tSec, pal);
        if (heroMode === "duplex") {
          drawDuplexScene(ctx, w, h, tSec, pal, true);
        } else if (heroMode === "multimodal") {
          drawMultimodalScene(ctx, w, h, tSec, pal, Math.floor(tSec * 0.5) % MODALITIES.length);
        } else {
          drawAgentScene(ctx, w, h, tSec, pal, 4, "balanced");
        }
      }

      if (demoCanvas) {
        const { ctx, w, h } = resizeCanvas(demoCanvas);
        ctx.clearRect(0, 0, w, h);
        drawGrid(ctx, w, h, pal.grid);
        if (activeDemo === "duplex") {
          drawDuplexScene(ctx, w, h, tSec, pal, false);
        } else if (activeDemo === "multimodal") {
          drawMultimodalScene(ctx, w, h, tSec, pal, mmState.selectedModality);
        } else {
          drawAgentScene(ctx, w, h, tSec, pal, rlState.step, rlState.exploreBias);
        }
      }

      if (!reducedMotion) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ==========================================================================
     Scroll reveal & wiring
     ========================================================================== */
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reducedMotion) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  }

  function wireEvents() {
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => applyTheme(theme === "dark" ? "light" : "dark"));
    }

    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));
    }

    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
      navLinks.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => navLinks.classList.remove("open"))
      );
    }

    document.querySelectorAll("[data-hero-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        heroMode = btn.dataset.heroMode;
        document
          .querySelectorAll("[data-hero-mode]")
          .forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    document.querySelectorAll("[data-demo-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDemo = btn.dataset.demoTab;
        document
          .querySelectorAll("[data-demo-tab]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        renderDemoPanel();
      });
    });

    const labCiteBtn = document.getElementById("labCiteBtn");
    if (labCiteBtn) {
      labCiteBtn.addEventListener("click", () =>
        openBibtexModal("Open Frontier Lab", DATA.labBibtex)
      );
    }

    const modalClose = document.getElementById("bibtexClose");
    const modalCopy = document.getElementById("bibtexCopy");
    const backdrop = document.getElementById("bibtexModal");
    if (modalClose) modalClose.addEventListener("click", closeBibtexModal);
    if (modalCopy) {
      modalCopy.addEventListener("click", () => {
        const code = document.getElementById("bibtexCode").textContent;
        copyText(code);
      });
    }
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeBibtexModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeBibtexModal();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(theme);
    wireEvents();
    applyLang(lang);
    initScrollReveal();
    initScrollProgressAndSpy();
    startCanvases();
  });
})();
