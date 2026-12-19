'use client'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

type Seat = {
  id: string
  seatNo: string
  roomId: string
}

type ReserveItem = {
  id: string
  seatId: string
  userName: string
  startTime: string
  endTime: string
  createAt: string
}

export default function RoomPage() {
  const params = useParams()
  const roomId = params.roomId as string
  const router = useRouter()

  const [seatList, setSeatList] = useState<Seat[]>([])
  const [reserveList, setReserveList] = useState<ReserveItem[]>([])
  const [showModal, setShowModal] = useState(false)
  const [curSeatId, setCurSeatId] = useState('')
  const [userName, setUserName] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')

  useEffect(() => {
    const allSeats: Seat[] = [
      { id: 's1', seatNo: 'A01', roomId: 'r1' },
      { id: 's2', seatNo: 'A02', roomId: 'r1' },
      { id: 's3', seatNo: 'A03', roomId: 'r1' },
      { id: 's4', seatNo: 'B01', roomId: 'r2' },
      { id: 's5', seatNo: 'B02', roomId: 'r2' },
      { id: 's6', seatNo: 'B03', roomId: 'r2' },
    ]
    const localSeat = localStorage.getItem('seats')
    if (!localSeat) {
      localStorage.setItem('seats', JSON.stringify(allSeats))
    }
    const sList: Seat[] = JSON.parse(localStorage.getItem('seats')!)
    setSeatList(sList.filter((s) => s.roomId === roomId))

    const rList: ReserveItem[] = JSON.parse(localStorage.getItem('reserves') || '[]')
    setReserveList(rList)
  }, [roomId])

  const isSeatUsed = (sid: string) => {
    return reserveList.some((r) => r.seatId === sid)
  }

  const openForm = (sid: string) => {
    if (isSeatUsed(sid)) return
    setCurSeatId(sid)
    setUserName('')
    setStartTime('')
    setEndTime('')
    setShowModal(true)
  }

  const submitReserve = () => {
    if (!userName || !startTime || !endTime) {
      alert('请填写完整信息')
      return
    }
    const newItem: ReserveItem = {
      id: Date.now().toString(),
      seatId: curSeatId,
      userName,
      startTime,
      endTime,
      createAt: new Date().toISOString(),
    }
    const newReserves = [...reserveList, newItem]
    localStorage.setItem('reserves', JSON.stringify(newReserves))
    setReserveList(newReserves)
    setShowModal(false)
    alert('预约成功！')
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={() => router.back()} className="mb-4 text-blue-600">
        ← 返回首页
      </button>
      <h1 className="text-2xl font-bold mb-6">自习室座位</h1>
      <div className="grid grid-cols-3 gap-4">
        {seatList.map((seat) => {
          const used = isSeatUsed(seat.id)
          return (
            <div
              key={seat.id}
              onClick={() => openForm(seat.id)}
              className={`p-4 text-center rounded cursor-pointer border-2 ${
                used
                  ? 'bg-gray-300 border-gray-400 cursor-not-allowed'
                  : 'bg-green-200 border-green-500 hover:bg-green-300'
              }`}
            >
              <div>{seat.seatNo}</div>
              <div className="text-sm mt-1">{used ? '已预约' : '可预约'}</div>
            </div>
          )
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-max-md w-full mx-4">
            <h3 className="text-xl font-semibold mb-4">座位预约</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm mb-1">预约人姓名</label>
                <input
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="border w-full px-3 py-2 rounded"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">开始时间</label>
                <input
                  type="datetime-local"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="border w-full px-3 py-2 rounded"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">结束时间</label>
                <input
                  type="datetime-local"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="border w-full px-3 py-2 rounded"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6 justify-end">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border rounded">
                取消
              </button>
              <button onClick={submitReserve} className="px-4 py-2 bg-blue-600 text-white rounded">
                提交预约
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
