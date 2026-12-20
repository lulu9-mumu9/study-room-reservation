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

function isClient() {
  return typeof window !== "undefined";
}

export function getBookings(): Booking[] {
  if (!isClient()) return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveBooking(item: Booking) {
  if (!isClient()) return;
  const list = getBookings();
  list.push(item);
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function cancelBooking(id: string) {
  if (!isClient()) return;
  const list = getBookings();
  const filtered = list.filter((b) => b.id !== id);
  localStorage.setItem(KEY, JSON.stringify(filtered));
}
