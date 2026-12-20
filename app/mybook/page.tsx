"use client";
import { useEffect, useState } from "react";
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

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">我的预约记录</h2>
      {list.length === 0 ? (
        <p className="text-slate-500">暂无预约记录，可以去首页预约座位</p>
      ) : (
        <div className="space-y-4">
          {list.map((b) => {
            const startTime = new Date(b.start);
            const isBefore = startTime > now;
            return (
              <div key={b.id} className="bg-white p-5 rounded-xl shadow flex justify-between items-center">
                <div>
                  <p className="font-semibold">自习室 {b.roomId}｜座位 {b.seatId}</p>
                  <p className="text-sm text-slate-500">姓名：{b.name}</p>
                  <p className="text-sm text-slate-500">时间：{b.start} ~ {b.end}</p>
                </div>
                {isBefore ? (
                  <button onClick={() => handleCancel(b.id)} className="px-4 py-2 bg-red-500 text-white rounded">取消预约</button>
                ) : (
                  <span className="text-slate-400">已结束</span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
