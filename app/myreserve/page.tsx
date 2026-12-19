'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

type ReserveItem = {
  id: string
  seatId: string
  userName: string
  startTime: string
  endTime: string
  createAt: string
}

export default function MyReserve() {
  const [list, setList] = useState<ReserveItem[]>([])

  useEffect(() => {
    const data: ReserveItem[] = JSON.parse(localStorage.getItem('reserves') || '[]')
    setList(data)
  }, [])

  const cancelReserve = (rid: string) => {
    const now = new Date()
    const target = list.find((x) => x.id === rid)
    if (!target) return
    const st = new Date(target.startTime)
    if (now > st) {
      alert('预约已经开始，不能取消')
      return
    }
    const newList = list.filter((x) => x.id !== rid)
    localStorage.setItem('reserves', JSON.stringify(newList))
    setList(newList)
    alert('已取消该预约')
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/" className="mb-4 inline-block text-blue-600">← 返回首页</Link>
      <h1 className="text-2xl font-bold mb-6">我的预约记录</h1>
      {list.length === 0 ? (
        <div className="text-gray-500">暂无预约记录</div>
      ) : (
        <div className="space-y-4">
          {list.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded shadow">
              <p>预约人：{item.userName}</p>
              <p>开始：{item.startTime}</p>
              <p>结束：{item.endTime}</p>
              <button
                onClick={() => cancelReserve(item.id)}
                className="mt-2 px-3 py-1 bg-red-500 text-white rounded text-sm"
              >
                取消预约
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
