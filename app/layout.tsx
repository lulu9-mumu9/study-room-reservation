import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans({ subsets: ["latin"] });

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
      <body className={`${notoSans.className} bg-gradient-to-br from-sky-50 via-white to-indigo-50 text-slate-800 min-h-screen flex flex-col`}>
        <header className="bg-white shadow-lg sticky top-0 z-40">
          <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-600">📖 自习室预约系统</h1>
            <nav className="flex gap-6 font-medium">
              <a href="/" className="hover:text-blue-600 transition">🏠 首页</a>
              <a href="/mybook" className="hover:text-blue-600 transition">📋 我的预约</a>
            </nav>
          </div>
        </header>
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="text-center py-4 text-slate-400 text-sm">
          课程实训项目｜数据保存在浏览器本地，清除缓存会丢失预约
        </footer>
      </body>
    </html>
  );
}
