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
    </div>
  );
}
