"use client";

import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 w-full border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-black/70">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div>
          <Link href="/" className="text-xl font-semibold tracking-tight">
            AI 工具导航
          </Link>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            帮你快速找到最合适的 AI 产品，灵感、效率与增长一次搞定。
          </p>
        </div>
        <nav className="hidden gap-6 text-sm sm:flex">
          <Link
            href="#top-picks"
            className="text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            热门推荐
          </Link>
          <Link
            href="#categories"
            className="text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            分类浏览
          </Link>
          <Link
            href="#submit"
            className="text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          >
            推荐工具
          </Link>
        </nav>
      </div>
    </header>
  );
}
