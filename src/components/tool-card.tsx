"use client";

import { ExternalLink } from "lucide-react";
import { AiTool } from "@/data/tools";

interface ToolCardProps {
  tool: AiTool;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
              {tool.name}
            </h3>
            <p className="mt-1 text-sm text-emerald-600 dark:text-emerald-400">
              {tool.highlight}
            </p>
          </div>
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {tool.pricing}
          </span>
        </div>
        <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
          {tool.description}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap gap-2 text-xs text-zinc-500">
        {tool.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-zinc-100 px-2.5 py-1 dark:bg-zinc-800 dark:text-zinc-300"
          >
            #{tag}
          </span>
        ))}
      </div>
      <a
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      >
        访问官网
        <ExternalLink className="h-4 w-4" />
      </a>
    </article>
  );
}
