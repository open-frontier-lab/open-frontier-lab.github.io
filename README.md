# Open Frontier Lab — Website

Official website for **[Open Frontier Lab](https://open-frontier-lab.github.io/)**, hosted via GitHub Pages with zero build step.

## Features
- **Academic editorial design** built around Open Frontier Lab's 60° slanted indigo-to-cyan brand mark
- **Bilingual EN / 中文 toggle** with `localStorage` persistence
- **Light / Dark theme toggle** honoring OS preference
- **Interactive client-side concept visualizers** for *Full-Duplex Interaction*, *Unified Multimodal Token Space*, and *Agent × RL Trajectory Search*
- **Reusable project showcase template** (`project.html?id=<project-id>`) with filterable index and BibTeX citation modal
- **Brand asset archive** under [`assets/`](./assets/)

## How to Add a Project, Paper, or Demo

Edit [`js/content.js`](./js/content.js) and append an entry to `SITE_DATA.works`:

```js
{
  id: "your-project-slug",
  year: "2026",
  status: "released", // "progress" | "preview" | "released"
  statusLabel: { en: "Open Source", zh: "已开源" },
  category: "multimodal", // "multimodal" | "full-duplex" | "agent-rl" | "infra"
  categoryLabel: { en: "Multimodal", zh: "多模态" },
  title: { en: "Project Title", zh: "项目标题" },
  authors: { en: "Author A, Author B", zh: "作者 A，作者 B" },
  summary: { en: "Short summary...", zh: "一句话简介……" },
  abstract: { en: "Detailed abstract...", zh: "详细摘要……" },
  deliverables: { en: ["Code", "Weights", "Demo"], zh: ["代码", "权重", "在线 Demo"] },
  tags: ["tag-1", "tag-2"],
  repo: "https://github.com/open-frontier-lab/your-repo",
  demoAnchor: "#demos",
  bibtex: `@misc{...}`
}
```

Push to `main` — GitHub Pages automatically updates the homepage grid and creates `https://open-frontier-lab.github.io/project.html?id=your-project-slug`.

## Local Preview

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.
