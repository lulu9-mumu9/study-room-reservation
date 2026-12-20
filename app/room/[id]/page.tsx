"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getBookings, saveBooking, Booking } from "@/lib/storage";

export default function RoomPage() {
  const params = useParams();
  const roomId = String(params.id);
  const seatCount = roomId === "301" ? 20 : 16;
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState("");
  const [form, setForm] = useState({ name: "", start: "", end: "" });
  const [tip, setTip] = useState("");

  useEffect(() => {
    setBookings(getBookings());
  }, []);

  // 判断座位在该时段是否被占用
  const isSeatTimeConflict = (sid: string, start: string, end: string) => {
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
      setTip("请填写全部信息！");
      return;
    }
    if (new Date(form.start) >= new Date(form.end)) {
      setTip("结束时间必须晚于开始时间！");
      return;
    }
    if (isSeatTimeConflict(selectedSeat, form.start, form.end)) {
      setTip("该座位这个时间段已经被预约！");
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
    setBookings(getBookings());
    setShowForm(false);
    setForm({ name: "", start: "", end: "" });
    setTip("预约成功！请到【我的预约】查看");
  };

  const isSeatBooked = (sid: string) => {
    return bookings.some((b) => b.roomId === roomId && b.seatId === sid);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">自习室 {roomId} 座位选择</h2>
        <div className="flex gap-4 text-sm">
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded">可预约</span>
          <span className="px-3 py-1 bg-gray-200 text-gray-600 rounded">已有预约</span>
        </div>
      </div>
      {tip && <div className="mb-4 p-3 rounded bg-slate-100 text-center">{tip}</div>}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {Array.from({ length: seatCount }, (_, i) => {
          const sid = `S${i + 1}`;
          const booked = isSeatBooked(sid);
          return (
            <button
              key={sid}
              disabled={booked}
              onClick={() => {
                if (!booked) {
                  setSelectedSeat(sid);
                  setShowForm(true);
                  setTip("");
                }
              }}
              className={`p-3 rounded-lg text-center transition ${
                booked
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-green-100 hover:bg-green-200 text-green-800"
              }`}
            >
              {sid}
            </button>
          );
        })}
      </div>
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <h3 className="font-bold mb-4">预约座位 {selectedSeat}</h3>
            <div className="space-y-3">
              <input
                className="w-full border p-2 rounded"
                placeholder="预约人姓名"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                className="w-full border p-2 rounded"
                type="datetime-local"
                value={form.start}
                onChange={(e) => setForm({ ...form, start: e.target.value })}
              />
              <input
                className="w-full border p-2 rounded"
                type="datetime-local"
                value={form.end}
                onChange={(e) => setForm({ ...form, end: e.target.value })}
              />
            </div>
            <div className="mt-5 flex gap-3 justify-end">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 border rounded">取消</button>
              <button onClick={submit} className="px-4 py-2 bg-blue-600 text-white rounded">确认预约</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
