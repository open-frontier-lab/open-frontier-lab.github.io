/**
 * Open Frontier Lab — Content Registry
 * Add entries to `SITE_DATA.works` and push to `main` to publish.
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
        works: "Projects",
        demos: "Figures",
        join: "Contact"
      },
      hero: {
        eyebrow: "Open Research Group",
        title: "Research in multimodal, interactive, and autonomous AI.",
        subtitle: "An open-source laboratory investigating unified perception and generation, full-duplex interaction, and reinforcement learning.",
        ctaPrimary: "Research areas",
        ctaSecondary: "Active tracks →",
        ctaGithub: "GitHub ↗",
        figureCaption: "Coupled research streams.",
        metaFocusLabel: "Scope",
        metaFocusVal: "Multimodal · Full-duplex · RL",
        metaModelLabel: "Publication",
        metaModelVal: "Open code, data recipes & reports",
        metaStageLabel: "Status",
        metaStageVal: "Initial series in preparation",
        modeMultimodal: "Multimodal",
        modeDuplex: "Full-duplex",
        modeAgent: "RL Agents"
      },
      mission: {
        title: "Mission",
        quote: "Open Frontier Lab conducts foundational and applied research on problems beyond current paradigms, with results shared openly for independent reproduction."
      },
      arc: {
        s1t: "Perception & generation",
        s1d: "Shared representations across modalities",
        s2t: "Continuous interaction",
        s2d: "Low-latency full-duplex systems",
        s3t: "Autonomous learning",
        s3d: "Reinforcement learning in environments"
      },
      research: {
        title: "Research areas"
      },
      works: {
        title: "Active research tracks",
        filterAll: "All",
        footnote: "Entries are maintained in <code>js/content.js</code>.",
        openPage: "Details",
        cite: "BibTeX",
        repo: "Code"
      },
      demos: {
        title: "Conceptual figures"
      },
      principles: {
        title: "Principles"
      },
      join: {
        title: "Correspondence",
        desc: "Open to researchers, graduate students, engineers, and collaborating laboratories.",
        ctaGithub: "GitHub Organization ↗",
        ctaCite: "Citation (BibTeX)",
        ctaGuide: "Contributor notes →"
      },
      footer: {
        home: "Home",
        tagline: "Independent open-source AI research.",
        colResearch: "Research",
        colLab: "Directory",
        colLinks: "Repositories",
        orgHome: "GitHub Org",
        profileReadme: "Profile README",
        siteRepo: "Website Source"
      },
      modal: {
        bibtexTitle: "BibTeX Citation",
        copy: "Copy BibTeX",
        close: "Close",
        copied: "Copied to clipboard"
      },
      projectPage: {
        back: "← Open Frontier Lab",
        abstract: "Abstract",
        objectives: "Planned Deliverables",
        citation: "Citation",
        demoNote: "Released code, weights, and demonstrations will be linked here."
      }
    },
    zh: {
      nav: {
        mission: "定位",
        research: "研究",
        works: "课题",
        demos: "图示",
        join: "联系"
      },
      hero: {
        eyebrow: "开放研究组织",
        title: "多模态、实时交互与自主智能的基础研究。",
        subtitle: "一个聚焦统一表征、全模态全双工与强化学习的开源学术实验室。",
        ctaPrimary: "研究方向",
        ctaSecondary: "在研课题 →",
        ctaGithub: "GitHub ↗",
        figureCaption: "三条研究主线的概念示意图。",
        metaFocusLabel: "范围",
        metaFocusVal: "多模态 · 全双工 · 强化学习",
        metaModelLabel: "公开方式",
        metaModelVal: "代码、数据配方与技术报告",
        metaStageLabel: "阶段",
        metaStageVal: "首批工作筹备中",
        modeMultimodal: "多模态",
        modeDuplex: "全双工",
        modeAgent: "RL 智能体"
      },
      mission: {
        title: "定位",
        quote: "Open Frontier Lab 围绕现有范式尚未解决的基础与应用问题开展研究，并公开代码与实验细节，便于独立复现与检验。"
      },
      arc: {
        s1t: "感知与生成",
        s1d: "跨模态统一表征",
        s2t: "连续交互",
        s2d: "低延迟全双工系统",
        s3t: "自主学习",
        s3d: "面向环境的强化学习"
      },
      research: {
        title: "研究方向"
      },
      works: {
        title: "在研课题",
        filterAll: "全部",
        footnote: "课题条目统一维护于 <code>js/content.js</code>。",
        openPage: "详情",
        cite: "BibTeX",
        repo: "代码"
      },
      demos: {
        title: "概念图示"
      },
      principles: {
        title: "研究原则"
      },
      join: {
        title: "交流与合作",
        desc: "欢迎研究者、研究生、工程师与合作实验室联系参与。",
        ctaGithub: "GitHub 组织 ↗",
        ctaCite: "引用（BibTeX）",
        ctaGuide: "参与说明 →"
      },
      footer: {
        home: "首页",
        tagline: "独立、开放的前沿 AI 研究。",
        colResearch: "研究",
        colLab: "目录",
        colLinks: "仓库",
        orgHome: "GitHub 组织",
        profileReadme: "组织 README",
        siteRepo: "网站源码"
      },
      modal: {
        bibtexTitle: "BibTeX 引用",
        copy: "复制 BibTeX",
        close: "关闭",
        copied: "已复制到剪贴板"
      },
      projectPage: {
        back: "← 返回首页",
        abstract: "摘要",
        objectives: "计划产出",
        citation: "引用格式",
        demoNote: "代码、模型权重与演示链接将在发布后补充。"
      }
    }
  },

  pillars: [
    {
      id: "multimodal",
      num: "I.",
      tag: { en: "Representations", zh: "统一表征" },
      title: {
        en: "Multimodal Perception & Generation",
        zh: "多模态感知与生成"
      },
      summary: {
        en: "Unified modeling across vision, audio, video, 3D, and text.",
        zh: "面向视觉、音频、视频、3D 与文本的统一建模。"
      },
      bullets: {
        en: [
          "Any-to-any architectures",
          "Spatio-temporal grounding",
          "Cross-modal alignment & generation"
        ],
        zh: [
          "任意到任意架构",
          "时空感知与对齐",
          "可控多模态生成"
        ]
      }
    },
    {
      id: "full-duplex",
      num: "II.",
      tag: { en: "Interaction", zh: "实时交互" },
      title: {
        en: "Omni-modal Full-duplex",
        zh: "全模态全双工"
      },
      summary: {
        en: "Parallel listening, visual observation, reasoning, and speech.",
        zh: "并行化的听觉、视觉理解、推理与流式表达。"
      },
      bullets: {
        en: [
          "Bidirectional low-latency streaming",
          "Turn-taking & interruption handling",
          "Long-horizon dialogue memory"
        ],
        zh: [
          "双向低延迟流式架构",
          "轮替与打断处理",
          "长程对话记忆"
        ]
      }
    },
    {
      id: "agent-rl",
      num: "III.",
      tag: { en: "Decision Making", zh: "决策学习" },
      title: {
        en: "Agents & Reinforcement Learning",
        zh: "Agent 与强化学习"
      },
      summary: {
        en: "Planning, tool use, and policy optimization from environment feedback.",
        zh: "基于环境反馈的规划、工具调用与策略优化。"
      },
      bullets: {
        en: [
          "Long-horizon planning & memory",
          "Verifiable rewards & online RL",
          "Transfer to real software & web tasks"
        ],
        zh: [
          "长程规划与记忆机制",
          "可验证奖励与在线强化学习",
          "真实软件与网络任务泛化"
        ]
      }
    },
    {
      id: "frontier",
      num: "IV.",
      tag: { en: "Foundations", zh: "延伸基础" },
      title: {
        en: "World Models & Evaluation",
        zh: "世界模型与评测"
      },
      summary: {
        en: "Predictive dynamics, simulation, and reproducible benchmarks.",
        zh: "动态预测、仿真环境与可复现评测基准。"
      },
      bullets: {
        en: [
          "World dynamics & spatial reasoning",
          "Benchmarks for real-time & agentic systems",
          "Reliability & alignment"
        ],
        zh: [
          "世界动态与空间推理",
          "实时与智能体评测体系",
          "可靠性与对齐研究"
        ]
      }
    }
  ],

  works: [
    {
      id: "ofl-multimodal-track",
      year: "2026",
      status: "progress",
      statusLabel: { en: "In preparation", zh: "筹备中" },
      category: "multimodal",
      categoryLabel: { en: "Multimodal", zh: "多模态" },
      title: {
        en: "Unified Multimodal Perception & Generation",
        zh: "统一多模态感知与生成"
      },
      authors: {
        en: "Open Frontier Lab",
        zh: "Open Frontier Lab"
      },
      summary: {
        en: "Shared token spaces for fine-grained perception and controllable generation.",
        zh: "以统一 Token 空间连接细粒度感知与可控生成。"
      },
      abstract: {
        en: "This track investigates unified architectures, shared token spaces, and training recipes that preserve fine-grained perception while enabling native interleaved reasoning and generation.",
        zh: "本课题研究统一架构、共享 Token 空间与训练配方，在保持细粒度感知能力的同时支持原生的交错推理与生成。"
      },
      deliverables: {
        en: [
          "Architecture & reproducible training recipe",
          "Technical report with ablation studies",
          "Evaluation suite & code release"
        ],
        zh: [
          "模型架构与可复现训练配方",
          "含消融实验的技术报告",
          "评测套件与开源代码"
        ]
      },
      repo: "https://github.com/open-frontier-lab",
      demoAnchor: "#demos",
      bibtex: `@misc{ofl2026multimodal,
  title={Unified Multimodal Perception and Generation},
  author={{Open Frontier Lab}},
  year={2026},
  url={https://open-frontier-lab.github.io/project.html?id=ofl-multimodal-track}
}`
    },
    {
      id: "ofl-duplex-track",
      year: "2026",
      status: "progress",
      statusLabel: { en: "In preparation", zh: "筹备中" },
      category: "full-duplex",
      categoryLabel: { en: "Full-duplex", zh: "全双工" },
      title: {
        en: "Streaming Omni-modal Full-duplex Systems",
        zh: "流式全模态全双工系统"
      },
      authors: {
        en: "Open Frontier Lab",
        zh: "Open Frontier Lab"
      },
      summary: {
        en: "Bidirectional streaming inference and evaluation for turn-taking and interruption.",
        zh: "面向轮替与打断处理的双向流式推理与评测。"
      },
      abstract: {
        en: "This track studies full-duplex streaming inference, dynamic interruption recovery, and standardized latency-and-quality evaluation for continuous audio-visual interaction.",
        zh: "本课题研究全双工流式推理、动态打断恢复，以及面向连续音视频交互的延迟与质量评测。"
      },
      deliverables: {
        en: [
          "Streaming reference implementation",
          "Turn-taking & interruption benchmark",
          "Technical report"
        ],
        zh: [
          "流式推理参考实现",
          "轮替与打断评测基准",
          "技术报告"
        ]
      },
      repo: "https://github.com/open-frontier-lab",
      demoAnchor: "#demos",
      bibtex: `@misc{ofl2026fullduplex,
  title={Streaming Omni-modal Full-duplex Systems},
  author={{Open Frontier Lab}},
  year={2026},
  url={https://open-frontier-lab.github.io/project.html?id=ofl-duplex-track}
}`
    },
    {
      id: "ofl-agent-rl-track",
      year: "2026",
      status: "progress",
      statusLabel: { en: "In preparation", zh: "筹备中" },
      category: "agent-rl",
      categoryLabel: { en: "RL Agents", zh: "强化学习" },
      title: {
        en: "Interactive Environments & RL Post-Training",
        zh: "交互式环境与强化学习后训练"
      },
      authors: {
        en: "Open Frontier Lab",
        zh: "Open Frontier Lab"
      },
      summary: {
        en: "Modular sandboxes, verifiable rewards, and online RL recipes.",
        zh: "模块化沙盒环境、可验证奖励与在线 RL 配方。"
      },
      abstract: {
        en: "This track develops modular task environments, verifiable outcome and process rewards, and reproducible online RL recipes for long-horizon planning and tool use.",
        zh: "本课题构建模块化任务环境、可验证结果与过程奖励，以及面向长程规划和工具调用的可复现 RL 配方。"
      },
      deliverables: {
        en: [
          "Modular sandbox suite",
          "Verifiable reward & RL recipes",
          "Trajectory evaluation tools"
        ],
        zh: [
          "模块化沙盒环境",
          "可验证奖励与 RL 训练配方",
          "轨迹评测与分析工具"
        ]
      },
      repo: "https://github.com/open-frontier-lab",
      demoAnchor: "#demos",
      bibtex: `@misc{ofl2026agentrl,
  title={Interactive Environments and RL Post-Training},
  author={{Open Frontier Lab}},
  year={2026},
  url={https://open-frontier-lab.github.io/project.html?id=ofl-agent-rl-track}
}`
    }
  ],

  principles: [
    {
      title: { en: "Openness", zh: "开放共享" },
      desc: {
        en: "Code, weights, and recipes released whenever feasible.",
        zh: "在可行前提下公开代码、权重与训练配方。"
      }
    },
    {
      title: { en: "Reproducibility", zh: "可复现性" },
      desc: {
        en: "Clear problem formulations, baselines, and ablations.",
        zh: "清晰的问题定义、基线对比与消融实验。"
      }
    },
    {
      title: { en: "Real-world grounding", zh: "系统落地" },
      desc: {
        en: "Evaluating latency, robustness, and practical utility.",
        zh: "重视延迟、鲁棒性与实际可用性评估。"
      }
    },
    {
      title: { en: "Independence", zh: "独立协作" },
      desc: {
        en: "Curiosity-driven work across institutions.",
        zh: "跨机构开展由好奇心驱动的学术合作。"
      }
    }
  ],

  labBibtex: `@misc{openfrontierlab2026,
  title={Open Frontier Lab},
  author={{Open Frontier Lab}},
  year={2026},
  howpublished={\\url{https://open-frontier-lab.github.io/}}
}`
};
