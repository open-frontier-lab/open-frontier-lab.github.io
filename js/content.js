/**
 * Open Frontier Lab — Single Source of Truth Content File
 *
 * To publish a new paper, project, or interactive demo:
 * Simply add or edit an entry in `SITE_DATA.works` below and push to `main`.
 * It will automatically appear in the homepage filter grid AND get its own
 * showcase page at `project.html?id=<your-id>`.
 */

window.SITE_DATA = {
  org: {
    name: "Open Frontier Lab",
    github: "https://github.com/open-frontier-lab",
    githubProfileRepo: "https://github.com/open-frontier-lab/.github",
    pagesRepo: "https://github.com/open-frontier-lab/open-frontier-lab.github.io",
    email: "contact@open-frontier-lab.org"
  },

  i18n: {
    en: {
      nav: {
        mission: "Mission",
        research: "Research",
        works: "Works",
        demos: "Demos",
        brand: "Assets",
        join: "Join Us"
      },
      hero: {
        eyebrow: "Open-Source Academic Research Collective",
        title: "Exploring the boundaries of <em>the unknown</em>. Building the intelligence of <em>the future</em>.",
        subtitle: "Open Frontier Lab investigates next-generation AI paradigms—unified multimodal intelligence, real-time omni-modal full-duplex interaction, and self-improving agents powered by reinforcement learning.",
        ctaPrimary: "Explore Research",
        ctaSecondary: "Try Concept Demos",
        ctaGithub: "GitHub Org",
        metaFocusLabel: "Core Focus",
        metaFocusVal: "Multimodal · Full-Duplex · Agent & RL",
        metaModelLabel: "Ethos",
        metaModelVal: "Open Science & Reproducibility",
        metaStageLabel: "Stage",
        metaStageVal: "Founding Research Wave",
        canvasLabel: "Signal Motif",
        modeMultimodal: "Multimodal",
        modeDuplex: "Full-Duplex",
        modeAgent: "Agent × RL"
      },
      mission: {
        index: "01 / Mission",
        title: "Beyond incremental benchmarks",
        quote: "We believe the most consequential breakthroughs live at the <strong>edges of what current paradigms cannot yet do</strong>. We ask foundational questions, build verifiable systems, and keep our discoveries open.",
        aside1: "Open Frontier Lab bridges rigorous academic inquiry with low-latency, deployable engineering—publishing code, recipes, evaluations, and technical notes whenever responsibly possible.",
        aside2: "Explore the unknown. Engineer the future. Keep it open."
      },
      research: {
        index: "02 / Research Directions",
        title: "Tightly coupled frontiers of intelligence",
        desc: "Our agenda spans perception, continuous real-time interaction, autonomous decision-making, and the infrastructure that makes open science reproducible."
      },
      works: {
        index: "03 / Works & Projects",
        title: "Papers, releases & research tracks",
        desc: "Our founding wave of open-source repositories, technical reports, and benchmarks is currently underway. Click any track to open its project page template.",
        filterAll: "All",
        footnote: "Maintainers: add new papers, weights, or demo links directly in <code>js/content.js</code> — each item automatically renders here and at <code>project.html?id=...</code>.",
        openPage: "Project Page",
        cite: "Cite",
        repo: "GitHub"
      },
      demos: {
        index: "04 / Interactive Demos",
        title: "Live concept visualizers",
        desc: "Explore lightweight client-side prototypes illustrating the mechanisms we study. Real model sandboxes (Hugging Face Spaces / WebRTC) will be linked here alongside each release.",
        badge: "Interactive Concept · Client-Side Prototype"
      },
      principles: {
        index: "05 / Open Science Principles",
        title: "How we build & share"
      },
      assets: {
        index: "06 / Brand Assets",
        title: "Official visual archive",
        desc: "Vector emblems and banners archived for papers, slides, blogs, and community repositories."
      },
      join: {
        index: "07 / Get Involved",
        title: "Build the frontier with us",
        desc: "We welcome curious researchers, ML & systems engineers, students, and partner labs interested in open, reproducible frontier AI.",
        ctaGithub: "Visit GitHub Organization",
        ctaCite: "Copy Lab Citation (BibTeX)",
        ctaGuide: "How to Contribute",
        roles: ["Researchers & Students", "ML Systems Engineers", "Eval & Reproducibility", "Academic Partners"]
      },
      footer: {
        home: "Home",
        tagline: "Toward open, grounded, and genuinely general intelligence.",
        orgHome: "GitHub Org",
        profileReadme: "Profile README",
        siteRepo: "Website Source",
        brandAssets: "Brand Assets"
      },
      modal: {
        bibtexTitle: "BibTeX Citation",
        copy: "Copy BibTeX",
        close: "Close",
        copied: "Copied to clipboard"
      },
      projectPage: {
        back: "← Back to Open Frontier Lab",
        abstract: "Overview & Motivation",
        objectives: "Planned Deliverables",
        roadmap: "Current Status",
        citation: "Citation",
        demoNote: "When this project publishes its live demo (Gradio / WebRTC / Hugging Face Space / video), the embed and launch links will appear here."
      }
    },
    zh: {
      nav: {
        mission: "愿景",
        research: "研究方向",
        works: "作品与项目",
        demos: "交互 Demo",
        brand: "视觉素材",
        join: "加入我们"
      },
      hero: {
        eyebrow: "开源前沿 AI 学术研究组织",
        title: "探索<em>未知的边界</em>，研究并塑造<em>未来的智能</em>。",
        subtitle: "Open Frontier Lab 聚焦下一代人工智能范式——统一多模态感知理解与生成、全模态全双工实时交互，以及由强化学习驱动的自进化智能体。",
        ctaPrimary: "浏览研究方向",
        ctaSecondary: "体验概念 Demo",
        ctaGithub: "GitHub 组织",
        metaFocusLabel: "核心方向",
        metaFocusVal: "多模态 · 全双工 · Agent & RL",
        metaModelLabel: "理念",
        metaModelVal: "开放科学 · 可复现研究",
        metaStageLabel: "阶段",
        metaStageVal: "首批课题筹备中",
        canvasLabel: "交互信号视觉化",
        modeMultimodal: "多模态",
        modeDuplex: "全双工",
        modeAgent: "Agent × RL"
      },
      mission: {
        index: "01 / 愿景与定位",
        title: "超越渐进式刷榜",
        quote: "我们相信真正重要的突破发生在<strong>当下范式尚未抵达的边界</strong>。我们提出本质性的科学问题，构建可验证的系统，并向全球社区开放共享。",
        aside1: "Open Frontier Lab 致力于连接严谨的学术探索与低延迟、可落地的系统工程——在负责任的前提下持续开源代码、配方、评测基准与技术报告。",
        aside2: "探索未知边界，塑造未来智能，坚持开放科学。"
      },
      research: {
        index: "02 / 核心研究方向",
        title: "紧密耦合的前沿智能版图",
        desc: "围绕感知与生成、持续实时交互、自主决策进化，以及让开放科学真正可复现的基础设施展开。"
      },
      works: {
        index: "03 / 作品与项目",
        title: "论文、开源项目与筹备方向",
        desc: "首批开源仓库、技术报告与评测基准正在筹备中。点击任意方向可预览对应的学术项目详情页模板。",
        filterAll: "全部",
        footnote: "维护提示：只需在 <code>js/content.js</code> 中新增或编辑条目，即可自动出现在本列表并生成独立页面 <code>project.html?id=...</code>。",
        openPage: "项目详情页",
        cite: "引用",
        repo: "GitHub"
      },
      demos: {
        index: "04 / 交互式概念 Demo",
        title: "可视化机制原型",
        desc: "通过轻量的前端交互原型直观理解我们的研究命题。后续每个正式项目发布时，真实模型 Demo（Hugging Face Spaces / WebRTC）将直接挂载于此。",
        badge: "交互概念 · 前端原型演示"
      },
      principles: {
        index: "05 / 开源与研究原则",
        title: "我们如何构建与共享"
      },
      assets: {
        index: "06 / 品牌视觉素材",
        title: "官方视觉资产归档",
        desc: "矢量图标与横版 Banner 统一归档，方便论文、幻灯片、技术博客与社区仓库直接复用。"
      },
      join: {
        index: "07 / 加入与合作",
        title: "与我们共同探索未知边界",
        desc: "我们欢迎对前沿 AI 抱有好奇心的研究者、算法与系统工程师、高校学生及合作实验室共同参与。",
        ctaGithub: "访问 GitHub 组织",
        ctaCite: "复制组织 BibTeX 引用",
        ctaGuide: "参与贡献指南",
        roles: ["研究者与学生", "算法与系统工程师", "评测与复现贡献者", "学术与产业合作"]
      },
      footer: {
        home: "首页",
        tagline: "迈向开放、可靠、真正通用的未来智能。",
        orgHome: "GitHub 组织",
        profileReadme: "组织 README",
        siteRepo: "网站源码",
        brandAssets: "视觉素材"
      },
      modal: {
        bibtexTitle: "BibTeX 引用",
        copy: "复制 BibTeX",
        close: "关闭",
        copied: "已复制到剪贴板"
      },
      projectPage: {
        back: "← 返回 Open Frontier Lab 首页",
        abstract: "研究概述与动机",
        objectives: "计划交付内容",
        roadmap: "当前进度",
        citation: "引用格式",
        demoNote: "项目正式发布交互 Demo（Gradio / WebRTC / Hugging Face Space / 演示视频）后，将在此处嵌入访问入口。"
      }
    }
  },

  pillars: [
    {
      id: "multimodal",
      num: "01",
      tag: { en: "Native Unified", zh: "原生统一建模" },
      title: {
        en: "Multimodal Perception, Understanding & Generation",
        zh: "多模态感知、理解与生成"
      },
      summary: {
        en: "Moving beyond siloed encoders and bolted-on adapters toward unified representations and native any-to-any intelligence.",
        zh: "超越割裂的单模态编码器与拼接式适配，走向统一表征与原生任意到任意（Any-to-Any）智能。"
      },
      bullets: {
        en: [
          "Unified architectures for vision, audio, video, 3D & language",
          "Fine-grained spatio-temporal perception and grounded reasoning",
          "Interleaved understanding and controllable multimodal generation",
          "Efficient tokenization, scaling laws & cross-modal alignment"
        ],
        zh: [
          "面向视觉、音频、视频、3D 与文本的统一建模架构",
          "细粒度时空感知、空间理解与可验证推理",
          "交错式多模态理解与可控生成",
          "高效分词/编码机制、跨模态对齐与 Scaling Laws"
        ]
      }
    },
    {
      id: "full-duplex",
      num: "02",
      tag: { en: "Real-Time Streaming", zh: "低延迟流式交互" },
      title: {
        en: "Omni-modal Full-duplex Interaction",
        zh: "全模态全双工交互"
      },
      summary: {
        en: "Advancing AI from turn-based request–response tools to fluid, continuous companions that listen, observe, think, and speak simultaneously.",
        zh: "推动 AI 从回合制问答工具迈向边听、边看、边思考、边表达的持续在线实时交互体。"
      },
      bullets: {
        en: [
          "End-to-end low-latency streaming across speech, vision & action",
          "Parallel listening, observing, reasoning, and speaking",
          "Natural turn-taking, barge-in handling, prosody & affect",
          "Persistent memory and proactive state tracking in open dialogue"
        ],
        zh: [
          "语音、视觉、文本与动作流的端到端低延迟感知与生成",
          "并行监听、观察、推理与表达的双工架构",
          "自然轮替（Turn-taking）、实时打断与情感韵律",
          "开放式长对话中的持续记忆与主动状态建模"
        ]
      }
    },
    {
      id: "agent-rl",
      num: "03",
      tag: { en: "Autonomous Systems", zh: "自主进化系统" },
      title: {
        en: "Agents & Reinforcement Learning",
        zh: "Agent 与强化学习（RL）"
      },
      summary: {
        en: "Building autonomous, self-improving agents capable of long-horizon planning, tool use, and adaptation in dynamic environments.",
        zh: "构建能够在复杂动态环境中自主规划、调用工具并持续进化的智能体。"
      },
      bullets: {
        en: [
          "Long-horizon planning, memory & multi-agent collaboration",
          "Scalable RL, verifiable rewards & online post-training",
          "World feedback loops, curriculum learning & generalization",
          "Execution across software, web, research & real workflows"
        ],
        zh: [
          "长程规划、工具调用、记忆系统与多智能体协作",
          "可扩展 RL、可验证奖励与在线后训练范式",
          "真实环境反馈闭环、课程学习与泛化提升",
          "面向软件工程、网络与科研场景的真实落地"
        ]
      }
    },
    {
      id: "frontier",
      num: "04",
      tag: { en: "Exploratory", zh: "延伸探索" },
      title: {
        en: "World Models, Evaluation & Open Infra",
        zh: "世界模型、评测与开放基建"
      },
      summary: {
        en: "Extending our core pillars with predictive dynamics, rigorous benchmarks, and reproducible training/streaming systems.",
        zh: "以动态预测建模、严谨基准与可复现训练/流式推理基础设施支撑核心研究方向。"
      },
      bullets: {
        en: [
          "World models, simulation environments & spatial intelligence",
          "Benchmarks for real-time, multimodal & agentic capabilities",
          "Safety, alignment & reliability for open-ended interaction",
          "Reproducible training recipes & streaming inference frameworks"
        ],
        zh: [
          "世界模型、仿真环境与具身空间智能",
          "面向实时交互、多模态与智能体的严谨基准",
          "安全性、对齐与可靠性研究",
          "可复现训练配方与流式推理框架"
        ]
      }
    }
  ],

  /**
   * Works / Research Tracks
   * Status options: "progress" | "preview" | "released"
   * Category options: "multimodal" | "full-duplex" | "agent-rl" | "infra"
   */
  works: [
    {
      id: "ofl-multimodal-track",
      year: "2026",
      status: "progress",
      statusLabel: { en: "In Progress", zh: "筹备中" },
      category: "multimodal",
      categoryLabel: { en: "Multimodal", zh: "多模态" },
      title: {
        en: "Unified Multimodal Perception & Generation",
        zh: "统一多模态感知、理解与生成框架"
      },
      authors: {
        en: "Open Frontier Lab Research Group",
        zh: "Open Frontier Lab 研究团队"
      },
      summary: {
        en: "An open research track exploring native unified representations across vision, audio, video, and language—bridging fine-grained perception with controllable generation.",
        zh: "探索跨越视觉、音频、视频与语言的原生统一表征，打通细粒度感知理解与可控生成的开放研究项目。"
      },
      abstract: {
        en: "Current multimodal pipelines often stitch together independently pretrained encoders and generators via shallow projection layers. This track investigates unified architectures, shared token spaces, and cross-modal training recipes that retain fine-grained perception while enabling native interleaved reasoning and generation. Code, data recipes, and technical reports will be released openly upon milestone verification.",
        zh: "现有的多模态方案通常通过浅层映射将独立预训练的编码器与生成器拼接在一起。本课题探索统一架构、共享 Token 空间与跨模态训练配方，在保留细粒度感知能力的同时实现原生的交错式推理与生成。达成里程碑后将公开代码、数据配方与技术报告。"
      },
      deliverables: {
        en: [
          "Open architecture & reproducible training recipe",
          "Cross-modal alignment & scaling study technical report",
          "Evaluation suite covering perception, reasoning & generation",
          "Interactive Hugging Face Space demo"
        ],
        zh: [
          "开源模型架构与可复现训练配方",
          "跨模态对齐与 Scaling 研究技术报告",
          "覆盖感知、推理与生成的评测套件",
          "Hugging Face Space 在线交互 Demo"
        ]
      },
      tags: ["unified-model", "perception", "generation", "open-recipe"],
      repo: "https://github.com/open-frontier-lab",
      demoAnchor: "#demos",
      bibtex: `@misc{ofl2026multimodal,
  title={Unified Multimodal Perception, Understanding and Generation},
  author={{Open Frontier Lab}},
  year={2026},
  url={https://open-frontier-lab.github.io/project.html?id=ofl-multimodal-track}
}`
    },
    {
      id: "ofl-duplex-track",
      year: "2026",
      status: "progress",
      statusLabel: { en: "In Progress", zh: "筹备中" },
      category: "full-duplex",
      categoryLabel: { en: "Full-Duplex", zh: "全模态全双工" },
      title: {
        en: "Streaming Omni-modal Full-duplex Engine & Benchmark",
        zh: "流式全模态全双工交互引擎与基准"
      },
      authors: {
        en: "Open Frontier Lab Research Group",
        zh: "Open Frontier Lab 研究团队"
      },
      summary: {
        en: "Low-latency streaming architecture and diagnostic benchmark for simultaneous listening, observing, thinking, and speaking with natural turn-taking and barge-in handling.",
        zh: "面向边听、边看、边思考、边表达的低延迟流式交互架构与诊断基准，重点关注自然轮替与打断处理。"
      },
      abstract: {
        en: "Human communication is inherently continuous and bidirectional, whereas most AI systems remain locked in strict turn-based pipelines. This track focuses on full-duplex streaming inference, dynamic interruption recovery, prosody/affect sensitivity, and standardized latency-plus-quality evaluation so researchers can rigorously compare real-time omni-modal systems.",
        zh: "人类交流本质上是连续且双向并行的，而当前大多数 AI 系统仍局限于严格的回合制流水线。本课题聚焦全双工流式推理、动态打断恢复、韵律与情感感知，以及兼顾延迟与交互质量的标准化评测体系。"
      },
      deliverables: {
        en: [
          "Low-latency WebRTC / streaming inference reference stack",
          "Turn-taking, interruption & continuous memory benchmark",
          "Live browser-based voice & vision duplex demo",
          "Technical report & open evaluation scripts"
        ],
        zh: [
          "低延迟 WebRTC / 流式推理参考实现",
          "轮替、打断与长程记忆评测基准",
          "基于浏览器的语音/视觉全双工在线 Demo",
          "技术报告与开源评测脚本"
        ]
      },
      tags: ["full-duplex", "omni-modal", "streaming", "benchmark"],
      repo: "https://github.com/open-frontier-lab",
      demoAnchor: "#demos",
      bibtex: `@misc{ofl2026fullduplex,
  title={Streaming Omni-modal Full-duplex Engine and Benchmark},
  author={{Open Frontier Lab}},
  year={2026},
  url={https://open-frontier-lab.github.io/project.html?id=ofl-duplex-track}
}`
    },
    {
      id: "ofl-agent-rl-track",
      year: "2026",
      status: "progress",
      statusLabel: { en: "In Progress", zh: "筹备中" },
      category: "agent-rl",
      categoryLabel: { en: "Agent & RL", zh: "Agent & RL" },
      title: {
        en: "Scalable Agent Environments & RL Post-Training Pipeline",
        zh: "可扩展 Agent 环境套件与 RL 后训练流水线"
      },
      authors: {
        en: "Open Frontier Lab Research Group",
        zh: "Open Frontier Lab 研究团队"
      },
      summary: {
        en: "Interactive sandbox environments, verifiable reward functions, and distributed online RL recipes for training long-horizon, self-improving agents.",
        zh: "面向长程自进化智能体的交互式沙盒环境、可验证奖励机制与分布式在线强化学习训练流水线。"
      },
      abstract: {
        en: "Scaling agent capabilities requires going beyond static demonstrations toward reliable feedback loops in realistic environments. This track builds modular task sandboxes, verifiable outcome and process rewards, and reproducible RL training infrastructure for studying multi-step planning, tool use, and continual adaptation.",
        zh: "要突破智能体能力上限，必须超越静态示范数据，在真实可控的环境中建立可靠的反馈闭环。本课题构建模块化任务沙盒、可验证的结果/过程奖励以及可复现的 RL 训练基础设施，用于系统研究多步规划、工具调用与持续适应。"
      },
      deliverables: {
        en: [
          "Modular sandbox suite for software, web & research tasks",
          "Verifiable reward design & online RL training recipes",
          "Trajectory explorer & failure-analysis toolkit",
          "Open evaluation leaderboard & reproduction guide"
        ],
        zh: [
          "面向软件、网络与科研任务的模块化沙盒套件",
          "可验证奖励设计与在线 RL 训练配方",
          "轨迹可视化与失败归因分析工具",
          "开源评测与复现指南"
        ]
      },
      tags: ["agent", "reinforcement-learning", "rlvr", "environments"],
      repo: "https://github.com/open-frontier-lab",
      demoAnchor: "#demos",
      bibtex: `@misc{ofl2026agentrl,
  title={Scalable Agent Environments and RL Post-Training Pipeline},
  author={{Open Frontier Lab}},
  year={2026},
  url={https://open-frontier-lab.github.io/project.html?id=ofl-agent-rl-track}
}`
    },
    {
      id: "ofl-open-web",
      year: "2026",
      status: "released",
      statusLabel: { en: "Open Source", zh: "已开源" },
      category: "infra",
      categoryLabel: { en: "Open Infra", zh: "开放基建" },
      title: {
        en: "Open Frontier Lab Web & Brand System",
        zh: "Open Frontier Lab 官网与视觉规范"
      },
      authors: {
        en: "Open Frontier Lab",
        zh: "Open Frontier Lab"
      },
      summary: {
        en: "Zero-build academic GitHub Pages template, bilingual project showcase schema, and vector brand assets for open-source AI labs.",
        zh: "零构建学术 GitHub Pages 站点、双语项目展示模板与矢量品牌视觉资产，支持快速发布论文与交互 Demo。"
      },
      abstract: {
        en: "Built directly for instant deployment on GitHub Pages without fragile build pipelines. Researchers can add new publications, code releases, and interactive demos by editing a single structured content file (js/content.js).",
        zh: "专为 GitHub Pages 即时部署设计，无复杂构建依赖。研究者只需编辑单个结构化配置文件（js/content.js），即可发布新论文、开源代码与交互式 Demo 页面。"
      },
      deliverables: {
        en: [
          "Zero-build bilingual EN/ZH responsive site with light/dark mode",
          "Interactive client-side concept visualizers for core research pillars",
          "Reusable project detail page template (project.html?id=...)",
          "Official SVG & JPEG brand archive"
        ],
        zh: [
          "零构建中英双语、支持明暗主题切换的响应式站点",
          "三大核心研究方向的前端交互概念演示台",
          "可复用的学术项目详情页模板（project.html?id=...）",
          "官方 SVG 与 JPEG 品牌视觉归档"
        ]
      },
      tags: ["github-pages", "bilingual", "template", "brand-system"],
      repo: "https://github.com/open-frontier-lab/open-frontier-lab.github.io",
      demoAnchor: "#demos",
      bibtex: `@misc{ofl2026web,
  title={Open Frontier Lab},
  author={{Open Frontier Lab}},
  year={2026},
  url={https://open-frontier-lab.github.io/}
}`
    }
  ],

  principles: [
    {
      num: "01",
      title: { en: "Open by Default", zh: "默认开放" },
      desc: {
        en: "Release code, model weights, data recipes, and technical reports whenever responsibly possible.",
        zh: "在负责任的前提下，尽量开源代码、模型权重、数据配方与技术报告。"
      }
    },
    {
      num: "02",
      title: { en: "Science Over Hype", zh: "科学优先" },
      desc: {
        en: "Favor clear problem formulations, honest ablations, and reproducible results over inflated claims.",
        zh: "坚持清晰的问题定义、诚实的消融实验与可复现结论，远离浮夸叙事。"
      }
    },
    {
      num: "03",
      title: { en: "Built for Reality", zh: "面向现实" },
      desc: {
        en: "Bridge rigorous theory with latency-aware, human-centered systems ready for real environments.",
        zh: "将严谨理论与低延迟、以人为本的系统工程结合，经得起真实环境检验。"
      }
    },
    {
      num: "04",
      title: { en: "Independent & Open", zh: "开放协作" },
      desc: {
        en: "Welcome curiosity-driven researchers, engineers, students, and partner labs worldwide.",
        zh: "欢迎全球范围内富有好奇心的研究者、工程师、学生与合作实验室共同参与。"
      }
    }
  ],

  assets: [
    {
      file: "./assets/open-frontier-lab-icon.svg",
      name: { en: "Gradient Icon", zh: "透明底渐变图标" },
      spec: "512×512 · SVG · Transparent",
      checker: true
    },
    {
      file: "./assets/open-frontier-lab-avatar-white.svg",
      name: { en: "Avatar (Light)", zh: "白底渐变头像" },
      spec: "512×512 · SVG · #FFFFFF",
      checker: false
    },
    {
      file: "./assets/open-frontier-lab-mono.svg",
      name: { en: "Monochrome Mark", zh: "单色标识" },
      spec: "512×512 · SVG · #0F172A",
      checker: true
    },
    {
      file: "./assets/open-frontier-lab-banner.jpeg",
      name: { en: "Horizontal Banner", zh: "横版 Logo Banner" },
      spec: "2688×1512 · JPEG",
      checker: false
    }
  ],

  labBibtex: `@misc{openfrontierlab2026,
  title={Open Frontier Lab: Exploring the Boundaries of Future AI},
  author={{Open Frontier Lab}},
  year={2026},
  howpublished={\\url{https://open-frontier-lab.github.io/}}
}`
};
