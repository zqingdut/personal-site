export type Language = 'en' | 'zh';

export const dictionary = {
  en: {
    nav: {
      blog: "Blog",
      projects: "Projects",
      news: "News",
    },
    hero: {
      role: "Developer, builder, and AI explorer.",
      bio: "Trying to make computers do the boring stuff so I can sleep more.",
      hacking: "Currently hacking on:",
      hackingItem: "Personal AI Website",
    },
    sections: {
      thoughts: "Latest Thoughts",
      featured: "Featured Project",
      daily: "Daily Brief",
      live: "Live",
      viewAll: "View All Issues",
      loading: "Fetching news...",
      source: "Web",
    },
    featured: {
      title: "OpenClaw Skills",
      desc: "A collection of agent capabilities for the modern AI assistant.",
      comment: "This is what powers my daily workflow. Must try.",
    },
    posts: [
      {
        id: 1,
        title: "Re-thinking Personal Knowledge Management",
        date: "2026-02-10",
        excerpt: "Why I moved everything back to local Markdown files.",
        tag: "Productivity",
      },
      {
        id: 2,
        title: "Building an AI Agent from Scratch",
        date: "2026-02-05",
        excerpt: "Lessons learned from debugging race conditions in LLM calls.",
        tag: "Dev",
      },
      {
        id: 3,
        title: "The State of React in 2026",
        date: "2026-01-28",
        excerpt: "Server Actions are great, but are we over-complicating things?",
        tag: "Tech",
      },
    ],
  },
  zh: {
    nav: {
      blog: "博客",
      projects: "项目",
      news: "动态",
    },
    hero: {
      role: "开发者、构建者、AI 探索者。",
      bio: "致力于让计算机处理枯燥的工作，这样我就能多睡会儿。",
      hacking: "正在折腾：",
      hackingItem: "个人 AI 网站",
    },
    sections: {
      thoughts: "最新想法",
      featured: "精选项目",
      daily: "每日简报",
      live: "实时",
      viewAll: "查看往期",
      loading: "加载新闻中...",
      source: "网络",
    },
    featured: {
      title: "OpenClaw 技能库",
      desc: "现代 AI 助手的核心能力集合。",
      comment: "这东西驱动了我每天的工作流，强烈推荐。",
    },
    posts: [
      {
        id: 1,
        title: "重新思考个人知识管理",
        date: "2026-02-10",
        excerpt: "为什么我把所有东西都迁回了本地 Markdown 文件。",
        tag: "生产力",
      },
      {
        id: 2,
        title: "从零构建 AI Agent",
        date: "2026-02-05",
        excerpt: "调试大模型调用竞态条件时的经验教训。",
        tag: "开发",
      },
      {
        id: 3,
        title: "2026 年的 React 现状",
        date: "2026-01-28",
        excerpt: "Server Actions 很棒，但我们是不是把事情搞复杂了？",
        tag: "技术",
      },
    ],
  },
};
