export type PricingTier = "免费" | "免费+付费" | "付费";

export type ToolCategory =
  | "文案创作"
  | "图像设计"
  | "视频制作"
  | "效率工具"
  | "开发辅助"
  | "营销运营"
  | "知识搜索";

export interface AiTool {
  id: string;
  name: string;
  description: string;
  url: string;
  category: ToolCategory;
  pricing: PricingTier;
  tags: string[];
  highlight: string;
  launchYear?: number;
}

export const categories: ToolCategory[] = [
  "文案创作",
  "图像设计",
  "视频制作",
  "效率工具",
  "开发辅助",
  "营销运营",
  "知识搜索",
];

export const pricingFilters: PricingTier[] = ["免费", "免费+付费", "付费"];

export const aiTools: AiTool[] = [
  {
    id: "typeflow",
    name: "Typeflow",
    description:
      "提供上下文感知的中文写作助手，支持文章、营销文案与邮件快速成稿。",
    url: "https://typeflow.ai",
    category: "文案创作",
    pricing: "免费+付费",
    tags: ["写作助手", "多语言", "团队协作"],
    highlight: "写作语气自定义与多人协同编辑。",
    launchYear: 2024,
  },
  {
    id: "wenxin-draft",
    name: "文心写作",
    description: "百度文心大模型驱动的写作平台，覆盖宣传、方案、剧本等模板。",
    url: "https://yiyan.baidu.com",
    category: "文案创作",
    pricing: "免费+付费",
    tags: ["国内模型", "模板库", "高频更新"],
    highlight: "官方模板丰富，适合快速出稿。",
    launchYear: 2023,
  },
  {
    id: "jang-e",
    name: "Jang.E",
    description: "专注商业海报与社交媒体素材的AI设计工具，提供中文提示词库。",
    url: "https://jang-e.com",
    category: "图像设计",
    pricing: "免费+付费",
    tags: ["海报设计", "PPT素材", "图像编辑"],
    highlight: "品牌色与字体一键适配，适合运营同学。",
    launchYear: 2023,
  },
  {
    id: "midjourney",
    name: "Midjourney",
    description: "生成高质量艺术风格图像，活跃的 Discord 社区提供灵感。",
    url: "https://www.midjourney.com",
    category: "图像设计",
    pricing: "付费",
    tags: ["艺术风格", "灵感库", "社区驱动"],
    highlight: "风格丰富，是创意工作者的灵感源。",
    launchYear: 2022,
  },
  {
    id: "kling",
    name: "快图（Kling）",
    description: "面向短视频创作者的智能剪辑工具，支持智能分镜与脚本生成。",
    url: "https://klingai.com",
    category: "视频制作",
    pricing: "免费+付费",
    tags: ["短视频", "剪辑", "脚本生成"],
    highlight: "剪脚本、图文转视频一站式搞定。",
    launchYear: 2024,
  },
  {
    id: "pika",
    name: "Pika Labs",
    description: "AI 视频生成平台，可将文字或静态图转换成动态画面。",
    url: "https://pika.art",
    category: "视频制作",
    pricing: "免费+付费",
    tags: ["视频生成", "动画", "社区素材"],
    highlight: "快速产出用于演示或概念验证的视频。",
    launchYear: 2023,
  },
  {
    id: "notion-ai",
    name: "Notion AI",
    description: "集成在 Notion 中的知识整理与写作助手，提升个人与团队效率。",
    url: "https://www.notion.so/product/ai",
    category: "效率工具",
    pricing: "付费",
    tags: ["知识管理", "自动总结", "团队协作"],
    highlight: "数据库、文档与AI深度结合，适合知识工作者。",
    launchYear: 2023,
  },
  {
    id: "cohere-notes",
    name: "Cohere Notes",
    description: "会议纪要与行动项自动生成，支持中文语音转文字。",
    url: "https://cohere.com",
    category: "效率工具",
    pricing: "免费+付费",
    tags: ["会议助手", "语音识别", "自动摘要"],
    highlight: "会议录音上传后自动生成行动清单。",
    launchYear: 2024,
  },
  {
    id: "cursor",
    name: "Cursor",
    description: "面向开发者的AI IDE，提供智能补全、重构和多文件代码生成。",
    url: "https://www.cursor.com",
    category: "开发辅助",
    pricing: "免费+付费",
    tags: ["代码补全", "多文件编辑", "VS Code 替代"],
    highlight: "针对大型代码库的上下文支持表现突出。",
    launchYear: 2023,
  },
  {
    id: "windsurf",
    name: "Windsurf",
    description:
      "基于大型语言模型的配对编程体验，自动规划任务并生成完整实现。",
    url: "https://codeium.com/windsurf",
    category: "开发辅助",
    pricing: "免费+付费",
    tags: ["任务规划", "代码解释", "多语言支持"],
    highlight: "可解释生成过程，便于开发者掌控产出。",
    launchYear: 2024,
  },
  {
    id: "zenflow",
    name: "ZenFlow",
    description:
      "帮助运营与营销团队从 brief 到落地素材的流程工具，支持团队协同。",
    url: "https://zenflow.ai",
    category: "营销运营",
    pricing: "免费+付费",
    tags: ["营销自动化", "内容协同", "审批流程"],
    highlight: "项目看板+AI内容生成，适合中小团队。",
    launchYear: 2024,
  },
  {
    id: "adcreative",
    name: "AdCreative.ai",
    description: "根据品牌素材与目标受众生成创意广告文案与图片。",
    url: "https://www.adcreative.ai",
    category: "营销运营",
    pricing: "付费",
    tags: ["广告创意", "多渠道素材", "转化优化"],
    highlight: "提供 A/B 测试建议与表现预测。",
    launchYear: 2022,
  },
  {
    id: "perplexity",
    name: "Perplexity",
    description:
      "基于实时网络数据的问答搜索引擎，自动给出引用来源，提高可信度。",
    url: "https://www.perplexity.ai",
    category: "知识搜索",
    pricing: "免费+付费",
    tags: ["检索增强", "多模态问答", "实时信息"],
    highlight: "适合做资料搜集与竞品分析。",
    launchYear: 2023,
  },
  {
    id: "deepl",
    name: "DeepL Write",
    description:
      "DeepL 推出的写作润色工具，擅长多语言翻译与风格调整。",
    url: "https://www.deepl.com/write",
    category: "知识搜索",
    pricing: "免费+付费",
    tags: ["翻译", "润色", "多语言"],
    highlight: "跨语言内容打磨表现突出。",
    launchYear: 2023,
  },
];
