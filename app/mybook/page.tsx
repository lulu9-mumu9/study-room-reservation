"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Booking, cancelBooking, getBookings } from "../../lib/storage";

export default function MyBookPage() {
  const [list, setList] = useState<Booking[]>([]);
  const now = new Date();

  function refresh() {
    setList(getBookings());
  }

  useEffect(() => refresh(), []);

  function handleCancel(id: string) {
    cancelBooking(id);
    refresh();
  }

  const fmt = (t: string) => t.replace("T", " ").slice(0, 16);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-800">我的预约记录</h2>
        <p className="mt-1 text-sm text-slate-500">共 {list.length} 条预约，待开始的预约可以取消</p>
      </div>

      {list.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
          <div className="text-4xl">📭</div>
          <p className="mt-3 text-slate-500">暂无预约记录</p>
          <Link
            href="/"
            className="inline-block mt-5 px-5 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 transition"
          >
            去首页预约座位
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((b) => {
            const startTime = new Date(b.start);
            const isBefore = startTime > now;
            return (
              <div
                key={b.id}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap justify-between items-center gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800">
                      自习室 {b.roomId}｜座位 {b.seatId}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        isBefore ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {isBefore ? "待开始" : "已结束"}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500">预约人：{b.name}</p>
                  <p className="text-sm text-slate-500">
                    时间：{fmt(b.start)} ~ {fmt(b.end)}
                  </p>
                </div>
                {isBefore ? (
                  <button
                    onClick={() => handleCancel(b.id)}
                    className="px-4 py-2 rounded-lg bg-red-500 text-white text-sm hover:bg-red-600 transition"
                  >
                    取消预约
                  </button>
                ) : (
                  <span className="text-slate-400 text-sm">已结束</span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
