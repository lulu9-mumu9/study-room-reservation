'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

type StudyRoom = {
  id: string
  roomName: string
  location: string
}

export default function Home() {
  const [roomList, setRoomList] = useState<StudyRoom[]>([])

  useEffect(() => {
    const initRooms: StudyRoom[] = [
      { id: 'r1', roomName: '3教‑201自习室', location: '第三教学楼2层' },
      { id: 'r2', roomName: '3教‑202自习室', location: '第三教学楼2层' },
    ]
    const local = localStorage.getItem('studyRooms')
    if (!local) {
      localStorage.setItem('studyRooms', JSON.stringify(initRooms))
      setRoomList(initRooms)
    } else {
      setRoomList(JSON.parse(local))
    }
  }, [])

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8">校园自习室座位预约系统</h1>
      <div className="mb-6 text-center">
        <Link href="/myreserve" className="bg-blue-600 text-white px-4 py-2 rounded">
          查看我的预约
        </Link>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {roomList.map((room) => (
          <Link
            key={room.id}
            href={`/${room.id}`}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold">{room.roomName}</h2>
            <p className="text-gray-500 mt-2">{room.location}</p>
            <div className="mt-4 text-blue-600">点击进入预约 →</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
