import Link from "next/link";

const rooms = [
  { id: "301", name: "301 自习室", desc: "靠窗安静区域，共 20 个座位" },
  { id: "302", name: "302 自习室", desc: "多媒体自习室，共 16 个座位" },
];

export default function HomePage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6 text-slate-800">选择自习室</h2>
      <div className="grid md:grid-cols-2 gap-5">
        {rooms.map((r) => (
          <Link key={r.id} href={`/room/${r.id}`}>
            <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
              <h3 className="text-lg font-bold text-blue-700">{r.name}</h3>
              <p className="text-slate-500 mt-2">{r.desc}</p>
              <div className="mt-4 text-blue-500 text-sm">点击进入选座 →</div>
            </div>
          </Link>
        ))}
      </div>
    </div>"use client";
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

  useEffect(() => {
    setBookings(getBookings());
  }, []);

  const isSeatBooked = (sid: string) => {
    return bookings.some((b) => b.roomId === roomId && b.seatId === sid);
  };

  const submit = () => {
    if (!form.name || !form.start || !form.end) return alert("请填全信息");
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
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">自习室 {roomId} 座位选择</h2>
      <div className="flex gap-4 mb-6 text-sm">
        <span className="px-3 py-1 bg-green-100 text-green-700 rounded">可预约</span>
        <span className="px-3 py-1 bg-gray-200 text-gray-600 rounded">已预约</span>
      </div>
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
                }
              }}
              className={`p-3 rounded-lg text-center ${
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

  );
}
