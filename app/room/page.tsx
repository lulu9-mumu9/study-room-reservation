"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Booking, getBookings, saveBooking } from "../../../lib/storage";

export default function RoomPage() {
  const params = useParams();
  const roomId = String(params.id);
  const seatCount = roomId === "301" ? 20 : 16;
  const now = Date.now();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState("");
  const [form, setForm] = useState({ name: "", start: "", end: "" });
  const [tip, setTip] = useState({ msg: "", type: "" });

  function refresh() {
    setBookings(getBookings());
  }

  useEffect(() => {
    refresh();
  }, []);

  function getSeatStatus(sid: string) {
    const item = bookings.find(
      (b) => b.roomId === roomId && b.seatId === sid
    );
    if (!item) return "free";
    const s = new Date(item.start).getTime();
    const e = new Date(item.end).getTime();
    if (e < now) return "free";
    return "occupied";
  }

  function handleSeatClick(sid: string) {
    if (getSeatStatus(sid) === "occupied") {
      setTip({ msg: "该座位已被预约", type: "err" });
      return;
    }
    setSelectedSeat(sid);
    setShowForm(true);
    setTip({ msg: "", type: "" });
  }

  function submit() {
    if (!form.name || !form.start || !form.end) {
      setTip({ msg: "请填写全部信息", type: "err" });
      return;
    }
    const startTime = new Date(form.start).getTime();
    const endTime = new Date(form.end).getTime();
    if (startTime < now) {
      setTip({ msg: "不能预约过去的时间", type: "err" });
      return;
    }
    if (endTime <= startTime) {
      setTip({ msg: "结束时间要晚于开始时间", type: "err" });
      return;
    }
    const newBooking: Booking = {
      id: Date.now().toString(),
      roomId,
      seatId: selectedSeat,
      name: form.name,
      start: form.start,
      end: form.end,
      createTime: now,
    };
    saveBooking(newBooking);
    refresh();
    setShowForm(false);
    setForm({ name: "", start: "", end: "" });
    setTip({ msg: "预约成功！", type: "ok" });
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-sky-50 p-6 md:p-10">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-800">自习室 {roomId}</h1>
        <p className="text-slate-500 mt-2">点击空闲座位发起预约</p>
      </header>

      <nav className="flex justify-center gap-6 mb-8">
        <Link href="/" className="text-slate-600 hover:text-blue-500">首页</Link>
        <Link href="/mybook" className="text-slate-600 hover:text-blue-500">我的预约</Link>
      </nav>

      {tip.msg && (
        <p className={`text-center mb-4 font-medium ${tip.type === "ok" ? "text-green-600" : "text-red-500"}`}>
          {tip.msg}
        </p>
      )}

      <div className="flex justify-center gap-6 mb-6 text-sm">
        <span className="flex items-center gap-2">
          <span className="w-5 h-5 rounded bg-green-400"></span>可预约
        </span>
        <span className="flex items-center gap-2">
          <span className="w-5 h-5 rounded bg-gray-300"></span>已预约
        </span>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md max-w-2xl mx-auto">
        <div className="grid grid-cols-5 gap-3">
          {Array.from({ length: seatCount }, (_, i) => {
            const seatId = String(i + 1);
            const status = getSeatStatus(seatId);
            return (
              <button
                key={seatId}
                onClick={() => handleSeatClick(seatId)}
                className={`py-3 rounded-lg transition-all duration-200 ${
                  status === "free"
                    ? "bg-green-400 hover:bg-green-500 hover:scale-105 text-white font-medium"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                {seatId}
              </button>
            );
          })}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md">
            <h3 className="font-semibold text-xl mb-4">预约座位 {selectedSeat}</h3>
            <div className="space-y-4">
              <input
                className="w-full border border-slate-200 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="预约人姓名"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="datetime-local"
                className="w-full border border-slate-200 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={form.start}
                onChange={(e) => setForm({ ...form, start: e.target.value })}
              />
              <input
                type="datetime-local"
                className="w-full border border-slate-200 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={form.end}
                onChange={(e) => setForm({ ...form, end: e.target.value })}
              />
              <div className="flex gap-3">
                <button
                  onClick={submit}
                  className="flex-1 bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition"
                >
                  提交预约
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-slate-200 py-3 rounded-lg hover:bg-slate-300 transition"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
