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
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">自习室 {roomId} 座位选择</h2>
        <div className="flex gap-2">
          <button onClick={() => refresh()} className="px-3 py-1 border rounded text-sm hover:bg-slate-100">🔄 刷新</button>
          <button onClick={() => setShowRule(true)} className="px-3 py-1 border rounded text-sm hover:bg-slate-100">📖 预约规则</button>
        </div>
      </div>

      <div className="flex gap-4 text-sm">
        <span className="px-3 py-1 bg-green-100 text-green-700 rounded">🟢 空闲可预约</span>
        <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded">🟡 已预约（未到时间）</span>
        <span className="px-3 py-1 bg-red-100 text-red-700 rounded">🔴 使用中</span>
      </div>

      {tip.msg && (
        <div className={`p-3 rounded text-center ${tip.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {tip.msg}
        </div>
      )}

      <div className="grid grid-cols-5 gap-3">
        {Array.from({ length: seatCount }, (_, i) => {
          const sid = `S${i + 1}`;
          const status = getSeatStatus(sid);
          const style = {
            free: "bg-green-100 hover:bg-green-200 text-green-800",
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
              className={`p-3 rounded-lg text-center transition font-medium ${style}`}
              title={status === "free" ? "点击预约" : "暂时不可预约"}
            >
              {sid}
            </button>
          );
        })}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-xl">
            <h3 className="font-bold mb-4 text-lg">📝 预约座位 {selectedSeat}</h3>
            <div className="space-y-3">
              <input className="w-full border p-2 rounded" placeholder="预约人姓名" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input className="w-full border p-2 rounded" type="datetime-local" value={form.start} onChange={(e) => setForm({ ...form, start: e.target.value })} />
              <input className="w-full border p-2 rounded" type="datetime-local" value={form.end} onChange={(e) => setForm({ ...form, end: e.target.value })} />
            </div>
            <div className="mt-5 flex gap-3 justify-end">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 border rounded hover:bg-slate-100">取消</button>
              <button onClick={submit} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">确认预约</button>
            </div>
          </div>
        </div>
      )}

      {showRule && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-xl">
            <h3 className="font-bold mb-3">📖 预约规则</h3>
            <ul className="text-sm space-y-2 text-slate-600">
              <li>1. 单次预约最长 8 小时</li>
              <li>2. 时间冲突无法重复预约同一座位</li>
              <li>3. 只有待开始预约才可以取消</li>
              <li>4. 数据保存在浏览器本地，清理缓存会丢失</li>
            </ul>
            <div className="mt-4 text-right">
              <button onClick={() => setShowRule(false)} className="px-4 py-2 bg-blue-600 text-white rounded">知道了</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
