import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 工具导航站",
  description: "精选 AI 产品与工作流灵感，让你快速搭建自己的导航站 MVP。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
