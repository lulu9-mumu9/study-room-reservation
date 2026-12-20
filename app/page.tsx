"use client";
import Link from "next/link";

const roomList = [
  { id: "301", name: "301 自习室", desc: "靠窗安静区域，共 20 个座位", open: "08:00 — 22:00" },
  { id: "302", name: "302 自习室", desc: "多媒体自习室，共 16 个座位", open: "08:00 — 21:30" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-sky-50 p-6 md:p-10">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-slate-800">校园自习室座位预约系统</h1>
        <p className="text-slate-500 mt-2">选择自习室，预约空闲座位</p>
      </header>

      <nav className="flex justify-center gap-6 mb-8">
        <Link href="/" className="font-bold text-blue-600 border-b-2 border-blue-500 pb-1">首页</Link>
        <Link href="/mybook" className="text-slate-600 hover:text-blue-500">我的预约</Link>
      </nav>

      <h2 className="text-lg font-semibold text-slate-700 mb-4">选择自习室</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {roomList.map((room) => (
          <Link
            key={room.id}
            href={`/room/${room.id}`}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
          >
            <h3 className="text-xl font-semibold text-slate-800">{room.name}</h3>
            <p className="text-slate-500 mt-1">{room.desc}</p>
            <p className="text-slate-400 text-sm mt-3">开放时间：{room.open}</p>
            <div className="mt-4 text-blue-500 text-sm">点击进入预约 →</div>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center text-slate-400 text-sm">
        提示：绿色座位代表可预约，灰色代表已被占用
      </div>
    </main>
  );
}
