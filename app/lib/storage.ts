export type Booking = {
  id: string;
  roomId: string;
  seatId: string;
  name: string;
  start: string;
  end: string;
  createAt: string;
};

export function getBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem("bookings");
  return raw ? JSON.parse(raw) : [];
}

export function saveBooking(b: Booking) {
  const list = getBookings();
  list.push(b);
  localStorage.setItem("bookings", JSON.stringify(list));
}

export function cancelBooking(id: string) {
  const list = getBookings().filter((item) => item.id !== id);
  localStorage.setItem("bookings", JSON.stringify(list));
}
