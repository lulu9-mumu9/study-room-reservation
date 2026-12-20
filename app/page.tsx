"use client";
import { useEffect, useState } from "react";
import { Booking, cancelBooking, getBookings } from "../lib/storage";

export default function MyBookPage() {
  const [list, setList] = useState<Booking[]>([]);
  const now = new Date().getTime();

  const refresh = () => setList(getBookings());
  useEffect(() => refresh(), []);

  const handleCancel = (id) => {
    cancelBooking(id);
    refresh();
  };
  const clearAll = () => {
    localStorage.removeItem("seat_booking_list");
    refresh();
  };

  const getStatus = (start, end) => {
    const s = new Date(start).getTime();
    const e = new Date(end).getTime();
    if (now < s) return { label: "待开始", cls: "bg-blue-100 text-blue-700" };
    if (now >= s && now < e) return { label: "进行中", cls: "bg-green-100 text-green-700" };
    return { label: "已结束", cls: "bg-slate-100 text-slate-500" };
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">我的预约记录</h2>
        <button onClick={clearAll} className="px-3 py-1 bg-rose-500 text-white rounded text-sm hover:bg-rose-600">清空全部记录</button>
      </div>

      {list.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <p className="text-slate-500 text-lg">暂无预约记录</p>
          <p className="text-slate-400 text-sm mt-2">前往首页选择自习室预约座位</p>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((b) => {
            const status = getStatus(b.start, b.end);
            return (
              <div key={b.id} className="bg-white p-5 rounded-xl shadow">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-lg">自习室 {b.roomId}｜座位 {b.seatId}</p>
                    <p className="text-sm text-slate-500">预约人：{b.name}</p>
                    <p className="text-sm text-slate-500">预约时段：{b.start} ～ {b.end}</p>
                    <p className="text-xs text-slate-400 mt-1">提交时间：{b.createAt}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs ${status.cls}`}>{status.label}</span>
                </div>
                {status.label === "待开始" && (
                  <div className="mt-3 text-right">
                    <button onClick={() => handleCancel(b.id)} className="px-4 py-2 bg-red-500 text-white rounded text-sm hover:bg-red-600">取消预约</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
