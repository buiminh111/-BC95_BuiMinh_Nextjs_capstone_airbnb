"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBooking } from "@/app/lib/api";
import { getSession } from "@/app/lib/session";

//Define required props
type BookingCardProps = {
  roomId: number;
  price: number;
  maxGuests: number;
};

const getDateAfter = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
};

const BookingCard = ({ roomId, price, maxGuests }: BookingCardProps) => {
  const router = useRouter();
  //react states that store values that can change
  const [guests, setGuests] = useState(1);
  const [checkIn, setCheckIn] = useState(() => getDateAfter(0));
  const [checkOut, setCheckOut] = useState(() => getDateAfter(1));
  const [isBooking, setIsBooking] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  const differenceInTime = checkOutDate.getTime() - checkInDate.getTime();

  const nights = Math.max(1, Math.ceil(differenceInTime / (1000 * 60 * 60 * 24)));

  const minimumCheckOutDate = new Date(checkIn);
  minimumCheckOutDate.setDate(minimumCheckOutDate.getDate() + 1);

  const minimumCheckOut = minimumCheckOutDate.toISOString().split("T")[0];
  //Define pricing variables
  const cleaningFee = 10;
  const serviceFee = 7;
  const roomSubtotal = price * nights;
  const totalPrice = roomSubtotal + cleaningFee + serviceFee;

  //authentication check before booking
  const handleBooking = async () => {
    setSuccess("");
    setError("");

    const session = getSession();

    if (!session) {
      router.push(`/login?next=${encodeURIComponent(`/rooms/${roomId}`)}`);
      return;
    }
    //handles loading, success, and failure
    try {
      setIsBooking(true);
      //submits the booking
      await createBooking({
        maPhong: roomId,
        ngayDen: `${checkIn}T00:00:00.000Z`,
        ngayDi: `${checkOut}T00:00:00.000Z`,
        soLuongKhach: guests,
        maNguoiDung: session.content.user.id,
      });

      setSuccess("Đặt phòng thành công!");
    } catch (bookingError) {
      console.error("Booking failed:", bookingError);
      setError("Không thể đặt phòng. Vui lòng thử lại.");
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="border border-gray-300 rounded-2xl shadow-lg p-6 sticky top-24">
      <p className="text-lg mb-4">
        <span className="font-semibold">${price} USD</span>
        <span className="text-gray-500 text-base"> / đêm</span>
      </p>

      <div className="border border-gray-400 rounded-xl overflow-hidden mb-4">
        <div className="grid grid-cols-2 divide-x divide-gray-400">
          <label className="p-3">
            <span className="block text-[10px] font-semibold uppercase">Nhận phòng</span>

            <input
              type="date"
              value={checkIn}
              min={getDateAfter(0)}
              onChange={(event) => {
                const newCheckIn = event.target.value;
                setCheckIn(newCheckIn);

                const nextDay = new Date(newCheckIn);
                nextDay.setDate(nextDay.getDate() + 1);

                const nextDayString = nextDay.toISOString().split("T")[0];

                if (checkOut < nextDayString) {
                  setCheckOut(nextDayString);
                }
              }}
              className="text-sm w-full outline-none"
            />
          </label>

          <label className="p-3">
            <span className="block text-[10px] font-semibold uppercase">Trả phòng</span>

            <input
              type="date"
              value={checkOut}
              min={minimumCheckOut}
              onChange={(event) => setCheckOut(event.target.value)}
              className="text-sm w-full outline-none"
            />
          </label>
        </div>

        <div className="border-t border-gray-400 p-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase">Khách</p>
            <p className="text-sm">
              {guests} / {maxGuests} khách
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={guests === 1}
              onClick={() => setGuests((current) => Math.max(1, current - 1))}
              className="w-8 h-8 rounded-full border disabled:opacity-40"
            >
              −
            </button>

            <span>{guests}</span>

            <button
              type="button"
              disabled={guests === maxGuests}
              onClick={() => setGuests((current) => Math.min(maxGuests, current + 1))}
              className="w-8 h-8 rounded-full border disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        disabled={isBooking}
        onClick={handleBooking}
        className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-lg py-3 mb-4 disabled:opacity-60"
      >
        {isBooking ? "Đang đặt phòng..." : "Đặt phòng"}
      </button>

      {success && <p className="text-center text-sm text-green-600 mb-4">{success}</p>}

      {error && <p className="text-center text-sm text-red-600 mb-4">{error}</p>}

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>
            {price} × {nights} đêm
          </span>
          <span>${roomSubtotal}</span>
        </div>

        <div className="flex justify-between">
          <span>Phí dọn dẹp</span>
          <span>${cleaningFee}</span>
        </div>

        <div className="flex justify-between">
          <span>Phí dịch vụ Airbnb</span>
          <span>${serviceFee}</span>
        </div>
      </div>

      <div className="border-t border-gray-300 mt-4 pt-4 flex justify-between font-semibold">
        <span>Tổng trước thuế</span>
        <span className="text-xl">${totalPrice}</span>
      </div>
    </div>
  );
};

export default BookingCard;
