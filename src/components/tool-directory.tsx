"use client";

import { useMemo, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { AiTool, ToolCategory, PricingTier } from "@/data/tools";
import { ToolCard } from "./tool-card";

interface ToolDirectoryProps {
  tools: AiTool[];
  categories: ToolCategory[];
  pricingFilters: PricingTier[];
}

export function ToolDirectory({
  tools,
  categories,
  pricingFilters,
}: ToolDirectoryProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ToolCategory | "全部">(
    "全部",
  );
  const [activePricing, setActivePricing] = useState<PricingTier | "全部">(
    "全部",
  );

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return tools.filter((tool) => {
      const matchQuery =
        !normalizedQuery ||
        tool.name.toLowerCase().includes(normalizedQuery) ||
        tool.description.toLowerCase().includes(normalizedQuery) ||
        tool.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery));

      const matchCategory =
        activeCategory === "全部" || tool.category === activeCategory;

      const matchPricing =
        activePricing === "全部" || tool.pricing === activePricing;

      return matchQuery && matchCategory && matchPricing;
    });
  }, [tools, query, activeCategory, activePricing]);

  const heroTools = useMemo(
    () =>
      tools
        .filter((tool) => tool.highlight.includes("协同") || tool.launchYear)
        .slice(0, 3),
    [tools],
  );

  return (
    <section className="mx-auto w-full max-w-5xl px-6 pb-10">
      <div className="relative mt-10 flex flex-col gap-6 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 p-8 text-white shadow-lg">
        <div className="flex flex-col gap-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-zinc-200">
            <Sparkles className="h-4 w-4" />
            精选推荐
          </div>
          <h2
            id="top-picks"
            className="text-2xl font-semibold leading-8 sm:text-3xl"
          >
            用 AI 组建你的效率兵器库
          </h2>
          <p className="text-sm text-zinc-300 sm:text-base">
            根据真实团队工作流程精选工具组合，先试用这些高口碑产品，再逐步扩展到细分场景。
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {heroTools.map((tool) => (
            <div
              key={tool.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
            >
              <p className="text-sm font-semibold">{tool.name}</p>
              <p className="mt-2 text-xs text-zinc-200">{tool.highlight}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-xs text-zinc-300">
                <span className="rounded-full bg-white/10 px-2 py-1">
                  {tool.category}
                </span>
                <span>{tool.pricing}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <h2
              id="categories"
              className="text-xl font-semibold text-zinc-900 dark:text-white"
            >
              分类浏览
            </h2>
            <p className="text-sm text-zinc-500">
              从熟悉的工作场景开始探索，或直接输入关键词查找你需要的工具。
            </p>
          </div>
          <div className="relative w-full md:w-[320px]">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full rounded-full border border-zinc-200 bg-white py-2 pl-10 pr-4 text-sm outline-none ring-4 ring-transparent transition focus:border-zinc-900 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-white"
              placeholder="搜索工具名称、能力或标签..."
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <FilterChip
            label="全部"
            active={activeCategory === "全部"}
            onClick={() => setActiveCategory("全部")}
          />
          {categories.map((category) => (
            <FilterChip
              key={category}
              label={category}
              active={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <FilterChip
            label="全部价格"
            active={activePricing === "全部"}
            onClick={() => setActivePricing("全部")}
            tone="secondary"
          />
          {pricingFilters.map((pricing) => (
            <FilterChip
              key={pricing}
              label={pricing}
              active={activePricing === pricing}
              onClick={() => setActivePricing(pricing)}
              tone="secondary"
            />
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2" role="list">
          {results.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-200 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
              暂未找到符合条件的工具，试试调整关键词或切换分类。
            </div>
          ) : (
            results.map((tool) => <ToolCard key={tool.id} tool={tool} />)
          )}
        </div>
      </div>

      <div
        id="submit"
        className="mt-16 rounded-3xl border border-zinc-200 bg-gradient-to-br from-white via-white to-zinc-100 p-8 text-zinc-900 shadow-sm dark:border-zinc-800 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-950 dark:text-white"
      >
        <h3 className="text-lg font-semibold">想推荐更多优质 AI 工具？</h3>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          我们正在持续补充国内外的高质量产品，欢迎提交你的常用工具、团队自研产品或使用心得。
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="https://airtable.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            提交推荐表单
          </a>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            * 提交后我们会在 48 小时内完成审核。
          </span>
        </div>
      </div>
    </section>
  );
}

interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  tone?: "primary" | "secondary";
}

function FilterChip({
  label,
  active,
  onClick,
  tone = "primary",
}: FilterChipProps) {
  const baseStyle =
    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2";

  const activeStyle =
    tone === "primary"
      ? "border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      : "border-emerald-600 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-400 dark:bg-emerald-950 dark:text-emerald-200";

  const inactiveStyle =
    tone === "primary"
      ? "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-500"
      : "border-zinc-200 bg-white text-zinc-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-emerald-500 dark:hover:text-emerald-200";

  return (
    <button
      type="button"
      className={`${baseStyle} ${
        active ? activeStyle : inactiveStyle
      } focus:ring-zinc-900/20 dark:focus:ring-white/20`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
