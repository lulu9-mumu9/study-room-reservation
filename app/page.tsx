"use client";
import Link from "next/link";

export default function HomePage() {
  const rooms = [
    { id: "301", name: "一号自习室", desc: "安静自习区，共20个座位", color: "bg-blue-50 border-blue-200 hover:border-blue-400" },
    { id: "302", name: "二号自习室", desc: "多媒体自习室，共16个座位", color: "bg-emerald-50 border-emerald-200 hover:border-emerald-400" },
  ];

  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold mb-2">选择自习室</h2>
        <p className="text-slate-500">点击卡片进入座位预约页面</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {rooms.map((room) => (
          <Link
            key={room.id}
            href={`/room/${room.id}`}
            className={`block p-6 rounded-xl border-2 transition-all hover:shadow-lg ${room.color}`}
          >
            <h3 className="text-xl font-bold">{room.name}</h3>
            <p className="text-slate-500 mt-2">{room.desc}</p>
            <div className="mt-3 text-blue-600 text-sm font-medium">点击进入选座 →</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
