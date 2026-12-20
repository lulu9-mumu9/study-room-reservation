import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "校园自习室座位预约系统",
  description: "自习室在线预约",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className={`${notoSans.className} bg-slate-50 min-h-screen`}>
        <header className="bg-white shadow-sm">
          <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-slate-800">📖 自习室预约系统</h1>
            <nav className="flex gap-4">
              <a href="/" className="text-slate-600 hover:text-blue-600">首页</a>
              <a href="/mybook" className="text-slate-600 hover:text-blue-600">我的预约</a>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
