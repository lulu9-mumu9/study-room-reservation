"use client";
import Link from "next/link";

const roomList = [
  {
    id: "301",
    name: "301 自习室",
    desc: "靠窗安静区域，光线充足，适合长时间自习",
    seats: 20,
    open: "08:00 — 22:00",
    icon: "🪟",
    accent: "bg-blue-50 text-blue-600",
  },
  {
    id: "302",
    name: "302 自习室",
    desc: "多媒体自习室，配备投影，适合小组讨论",
    seats: 16,
    open: "08:00 — 21:30",
    icon: "🎧",
    accent: "bg-indigo-50 text-indigo-600",
  },
];

const totalSeats = roomList.reduce((sum, r) => sum + r.seats, 0);

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero 横幅 */}
      <section className="rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white p-8 shadow-lg">
        <h2 className="text-2xl md:text-3xl font-bold">找个安静位置，开始今天的学习</h2>
        <p className="mt-2 text-blue-100">在线选择自习室与空闲座位，预约后到座即可使用</p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-white/15 px-3 py-1">🏫 {roomList.length} 间自习室</span>
          <span className="rounded-full bg-white/15 px-3 py-1">🪑 {totalSeats} 个座位</span>
          <span className="rounded-full bg-white/15 px-3 py-1">⏰ 全天开放预约</span>
        </div>
      </section>

      {/* 房间列表 */}
      <section>
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-slate-800">选择自习室</h3>
          <p className="text-slate-500 text-sm mt-1">点击卡片进入对应自习室，预约空闲座位</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roomList.map((room) => (
            <Link
              key={room.id}
              href={`/room/${room.id}`}
              className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex items-start justify-between">
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${room.accent}`}>
                  {room.icon}
                </span>
                <span className="text-xs text-slate-400">{room.open}</span>
              </div>
              <h4 className="mt-4 text-lg font-semibold text-slate-800">{room.name}</h4>
              <p className="mt-1 text-sm text-slate-500">{room.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  共 <span className="font-semibold text-slate-700">{room.seats}</span> 个座位
                </span>
                <span className="text-sm text-blue-500 group-hover:translate-x-1 transition-transform">
                  进入预约 →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 图例提示 */}
      <section className="rounded-2xl bg-white/70 border border-slate-100 px-6 py-4 text-sm text-slate-500">
        座位颜色说明：
        <span className="ml-2 text-green-600">🟢 空闲可预约</span>
        <span className="ml-3 text-amber-600">🟡 已预约（未到时间）</span>
        <span className="ml-3 text-red-500">🔴 使用中</span>
      </section>
    </div>
  );
}
