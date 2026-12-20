"use client";
import Link from "next/link";
import { getBookings } from "@/lib/storage";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [bookList, setBookList] = useState([]);
  const rooms = [
    { id: "301", name: "一号自习室", desc: "安静自习区，适合看书刷题，共20座位", icon: "📚", total: 20 },
    { id: "302", name: "二号自习室", desc: "多媒体自习室，可带电脑，共16座位", icon: "💻", total: 16 },
  ];

  useEffect(() => {
    setBookList(getBookings());
  }, []);

  const getRoomUsed = (rid) => bookList.filter(b => b.roomId === rid).length;

  return (
    <div className="space-y-6">
      {/* 公告栏 */}
      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl">
        <h3 className="font-bold text-amber-700">📢 公告</h3>
        <p className="text-sm text-amber-600 mt-1">预约座位请按时到场，不支持代预约，单次预约最长8小时。</p>
      </div>

      {/* 统计面板 */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <div className="text-2xl font-bold text-blue-600">2</div>
          <div className="text-slate-500 text-sm">自习室数量</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <div className="text-2xl font-bold text-green-600">36</div>
          <div className="text-slate-500 text-sm">总座位</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <div className="text-2xl font-bold text-orange-600">{bookList.length}</div>
          <div className="text-slate-500 text-sm">当前预约</div>
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">选择自习室</h2>
        <p className="text-slate-500">点击卡片进入座位页面进行预约</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {rooms.map((room) => {
          const used = getRoomUsed(room.id);
          const free = room.total - used;
          return (
            <Link
              key={room.id}
              href={`/room/${room.id}`}
              className="block p-6 rounded-xl border-2 border-slate-100 bg-white hover:shadow-xl hover:border-blue-200 transition-all"
            >
              <div className="text-3xl mb-2">{room.icon}</div>
              <h3 className="text-xl font-bold">{room.name}</h3>
              <p className="text-slate-500 mt-2">{room.desc}</p>
              <div className="mt-3 flex gap-3 text-sm">
                <span className="text-green-600">空闲：{free}</span>
                <span className="text-rose-500">已预约：{used}</span>
              </div>
              <div className="mt-3 text-blue-600 text-sm font-medium">👉 点击进入选座</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
