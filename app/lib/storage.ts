export type Booking = {
  id: string;
  roomId: string;
  seatId: string;
  name: string;
  start: string;
  end: string;
  createAt: string;
};

const KEY = "seat_booking_list";

export function getBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveBooking(item: Booking) {
  const list = getBookings();
  list.push(item);
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function cancelBooking(id: string) {
  const list = getBookings();
  const filtered = list.filter((b) => b.id !== id);
  localStorage.setItem(KEY, JSON.stringify(filtered));
}
