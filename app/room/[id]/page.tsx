"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Booking, getBookings, saveBooking } from "../../../lib/storage";

type SeatStatus = "free" | "booked" | "using";

export default function RoomPage() {
  const params = useParams();
  const roomId = String(params.id);
  const seatCount = roomId === "301" ? 20 : 16;
  const now = Date.now();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [showRule, setShowRule] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState("");
  const [form, setForm] = useState({ name: "", start: "", end: "" });
  const [tip, setTip] = useState({ msg: "", type: "" });

  const refresh = () => setBookings(getBookings());
  useEffect(() => refresh(), []);

  const getSeatStatus = (sid: string): SeatStatus => {
    const item = bookings.find((b) => b.roomId === roomId && b.seatId === sid);
    if (!item) return "free";
    const s = new Date(item.start).getTime();
    const e = new Date(item.end).getTime();
    if (now >= s && now < e) return "using";
    return "booked";
  };

  const isTimeConflict = (sid: string, start: string, end: string): boolean => {
    return bookings.some((b) => {
      if (b.roomId !== roomId || b.seatId !== sid) return false;
      const bStart = new Date(b.start).getTime();
      const bEnd = new Date(b.end).getTime();
      const s = new Date(start).getTime();
      const e = new Date(end).getTime();
      return !(e <= bStart || s >= bEnd);
    });
  };

  const freeCount = Array.from({ length: seatCount }, (_, i) => `S${i + 1}`).filter(
    (sid) => getSeatStatus(sid) === "free"
  ).length;

  const submit = () => {
    if (!form.name || !form.start || !form.end) {
      setTip({ msg: "请填写全部信息！", type: "error" });
      return;
    }
    const sTime = new Date(form.start).getTime();
    const eTime = new Date(form.end).getTime();
    if (sTime >= eTime) {
      setTip({ msg: "结束时间不能早于开始时间！", type: "error" });
      return;
    }
    if (eTime - sTime > 8 * 60 * 60 * 1000) {
      setTip({ msg: "单次预约不能超过8小时！", type: "error" });
      return;
    }
    if (isTimeConflict(selectedSeat, form.start, form.end)) {
      setTip({ msg: "该时段座位已被预约！", type: "error" });
      return;
    }
    const newBook: Booking = {
      id: Date.now().toString(),
      roomId,
      seatId: selectedSeat,
      ...form,
      createAt: new Date().toISOString(),
    };
    saveBooking(newBook);
    refresh();
    setShowForm(false);
    setForm({ name: "", start: "", end: "" });
    setTip({ msg: "✅ 预约成功！请到我的预约查看", type: "success" });
  };

  return (
    <div className="space-y-6">
      {/* 头部信息卡片 */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">自习室 {roomId}</h2>
          <p className="mt-1 text-sm text-slate-500">
            共 {seatCount} 个座位，当前 <span className="font-semibold text-green-600">{freeCount}</span> 个空闲
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => refresh()}
            className="px-4 py-2 rounded-lg border border-slate-200 text-sm text-slate-600 hover:bg-slate-50 transition"
          >
            🔄 刷新
          </button>
          <button
            onClick={() => setShowRule(true)}
            className="px-4 py-2 rounded-lg border border-slate-200 text-sm text-slate-600 hover:bg-slate-50 transition"
          >
            📖 预约规则
          </button>
        </div>
      </div>

      {/* 图例 */}
      <div className="flex flex-wrap gap-3 text-sm">
        <span className="px-3 py-1.5 rounded-lg bg-green-50 text-green-700 border border-green-100">🟢 空闲可预约</span>
        <span className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-100">🟡 已预约（未到时间）</span>
        <span className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 border border-red-100">🔴 使用中</span>
      </div>

      {tip.msg && (
        <div
          className={`p-3 rounded-xl text-center text-sm ${
            tip.type === "success" ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-600 border border-red-100"
          }`}
        >
          {tip.msg}
        </div>
      )}

      {/* 座位网格 */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 gap-3">
          {Array.from({ length: seatCount }, (_, i) => {
            const sid = `S${i + 1}`;
            const status = getSeatStatus(sid);
            const style = {
              free: "bg-green-100 hover:bg-green-200 text-green-800 hover:-translate-y-0.5 shadow-sm",
              booked: "bg-amber-100 text-amber-700 cursor-not-allowed",
              using: "bg-red-100 text-red-600 cursor-not-allowed",
            }[status];
            return (
              <button
                key={sid}
                disabled={status !== "free"}
                onClick={() => {
                  setSelectedSeat(sid);
                  setShowForm(true);
                  setTip({ msg: "", type: "" });
                }}
                className={`h-12 rounded-xl text-center transition font-medium ${style}`}
                title={status === "free" ? "点击预约" : "暂时不可预约"}
              >
                {sid}
              </button>
            );
          })}
        </div>
      </div>

      {/* 预约弹窗 */}
      {showForm && (
        <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-2xl">
            <h3 className="font-bold mb-4 text-lg text-slate-800">📝 预约座位 {selectedSeat}</h3>
            <div className="space-y-3">
              <input
                className="w-full border border-slate-200 p-2.5 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                placeholder="预约人姓名"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                className="w-full border border-slate-200 p-2.5 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                type="datetime-local"
                value={form.start}
                onChange={(e) => setForm({ ...form, start: e.target.value })}
              />
              <input
                className="w-full border border-slate-200 p-2.5 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                type="datetime-local"
                value={form.end}
                onChange={(e) => setForm({ ...form, end: e.target.value })}
              />
            </div>
            <div className="mt-5 flex gap-3 justify-end">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                取消
              </button>
              <button
                onClick={submit}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                确认预约
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 规则弹窗 */}
      {showRule && (
        <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-2xl">
            <h3 className="font-bold mb-3 text-slate-800">📖 预约规则</h3>
            <ul className="text-sm space-y-2 text-slate-600">
              <li>1. 单次预约最长 8 小时</li>
              <li>2. 时间冲突无法重复预约同一座位</li>
              <li>3. 只有待开始预约才可以取消</li>
              <li>4. 数据保存在浏览器本地，清理缓存会丢失</li>
            </ul>
            <div className="mt-4 text-right">
              <button
                onClick={() => setShowRule(false)}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
