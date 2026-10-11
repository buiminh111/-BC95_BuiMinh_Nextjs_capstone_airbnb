import React from "react";
import { ApiLocation, ApiRoom } from "../lib/api";
import Link from "next/link";

const RoomCard = ({ room, location }: { room: ApiRoom; location?: ApiLocation }) => {
  return (
    <Link href={`/rooms/${room.id}`} className="group block min-w-0 cursor-pointer">
      <div className="relative w-full aspect-square rounded-xl overflow-hidden">
        <img
          src={room.hinhAnh}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button className="absolute top-3 right-3 text-xl">🤍</button>
      </div>
      <div className="mt-2">
        <p className="font-medium text-sm truncate">{room.tenPhong}</p>
        <p className="text-gray-500 text-sm truncate">{location?.tenViTri ?? "không xác định"}</p>
        <p className="truncate text-sm text-gray-500">
          {room.khach} khách · {room.phongNgu} phòng ngủ · {room.giuong} giường
        </p>
        <p className="text-sm mt-1">
          <span className="font-semibold">${room.giaTien}</span> / đêm
        </p>
      </div>
    </Link>
  );
};

export default RoomCard;
