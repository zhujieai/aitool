import { SiteHeader } from "@/components/site-header";
import { ToolDirectory } from "@/components/tool-directory";
import { aiTools, categories, pricingFilters } from "@/data/tools";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 font-sans text-zinc-900 dark:from-black dark:via-zinc-900 dark:to-zinc-900 dark:text-white">
      <SiteHeader />
      <main>
        <section className="mx-auto w-full max-w-5xl px-6 pb-12 pt-16 sm:pb-16 sm:pt-24">
          <div className="grid gap-12 lg:grid-cols-[1.6fr,1fr] lg:items-center">
            <div className="flex flex-col gap-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-1 text-xs font-medium uppercase tracking-widest text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
                2025 最新整理
              </span>
              <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                打造你的 AI 工具导航站
              </h1>
              <p className="max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
                我们精选热门且经得起考验的 AI 产品，按常见工作场景组织，帮助你在最短时间内找到
                MVP 可用的组合方案。无论是内容创作、效率办公还是产品研发，都有对应的解决方案。
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#categories"
                  className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                >
                  开始探索
                </a>
                <a
                  href="#submit"
                  className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-700 transition hover:border-zinc-900 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white"
                >
                  提交你的推荐
                </a>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-6 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs uppercase tracking-widest text-zinc-500">
                    收录工具
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold">14+</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-zinc-500">
                    覆盖场景
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold">7 大类别</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-zinc-500">
                    重点标签
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold">30+</dd>
                </div>
              </dl>
            </div>
            <div className="space-y-4 rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70">
              <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-100">
                构建导航站思路
              </p>
              <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
                <li>1. 先用 JSON/TS 管理工具数据，方便日后接入 CMS。</li>
                <li>2. 首页突出热门组合，帮助新访客快速了解价值。</li>
                <li>3. 提供搜索与标签过滤，降低信息噪音。</li>
                <li>4. 保留用户提交入口，持续扩充站内内容。</li>
              </ul>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                ✅ 示例基于 Next.js App Router + Tailwind CSS，无需后端即可部署。
              </p>
            </div>
          </div>
        </section>

        <ToolDirectory
          tools={aiTools}
          categories={categories}
          pricingFilters={pricingFilters}
        />
      </main>
    </div>
  );
}
