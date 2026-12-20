"use client";
import Link from "next/link";

const roomList = [
  { id: "301", name: "301 自习室", desc: "靠窗安静区域，共 20 个座位", open: "08:00 — 22:00" },
  { id: "302", name: "302 自习室", desc: "多媒体自习室，共 16 个座位", open: "08:00 — 21:30" },
];

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">选择自习室</h2>
        <p className="text-slate-500 mt-1">点击卡片进入对应自习室，预约空闲座位</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

      <div className="text-center text-slate-400 text-sm">
        提示：绿色座位代表可预约，其他颜色代表已被占用
      </div>
    </div>
  );
}
