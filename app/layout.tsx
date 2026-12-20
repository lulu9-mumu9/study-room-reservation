import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "自习室座位预约系统",
  description: "校园自习室线上预约平台，课程实训项目",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-gradient-to-br from-sky-50 via-white to-indigo-50 text-slate-800 min-h-screen flex flex-col">
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
            <a href="/" className="flex items-center gap-2">
              <span className="text-2xl">📖</span>
              <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                自习室预约系统
              </span>
            </a>
            <nav className="flex gap-2 font-medium">
              <a
                href="/"
                className="px-3 py-1.5 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition"
              >
                🏠 首页
              </a>
              <a
                href="/mybook"
                className="px-3 py-1.5 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition"
              >
                📋 我的预约
              </a>
            </nav>
          </div>
        </header>
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">{children}</main>
        <footer className="text-center py-5 text-slate-400 text-sm">
          课程实训项目｜数据保存在浏览器本地，清除缓存会丢失预约
        </footer>
      </body>
    </html>
  );
}
