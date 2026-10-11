import Header from "@/app/components/Header";
import { getRoomById, getLocations } from "@/app/lib/api";
import BookingCard from "@/app/components/BookingCard";

const RoomDetailPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const roomId = Number(id);

  const room = await getRoomById(roomId);
  const locationsResponse = await getLocations();
  const location = locationsResponse.content.find((location) => location.id === room.maViTri);
  return (
    <div>
      <Header />
      <main className="max-w-7xl mx-auto w-full px-4 py-5 sm:px-6 sm:py-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <h1 className="text-xl font-semibold sm:text-2xl">{room.tenPhong}</h1>
          <div className="flex shrink-0 gap-4 text-sm font-medium">
            <button>🔗 Chia sẻ</button>
            <button>🤍 Lưu</button>
          </div>
        </div>
        <p className="underline text-sm mb-4">{location?.tenViTri ?? "không xác định"}</p>
        {/* Chỉ 1 ảnh lớn (API không trả gallery nhiều ảnh) */}
        <div className="relative h-64 w-full overflow-hidden rounded-xl sm:h-80 lg:h-[420px]">
          <img src={room.hinhAnh} alt={room.tenPhong} className="w-full h-full object-cover" />
        </div>
        <div className="mt-7 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-3 lg:gap-10">
          <div className="lg:col-span-2">
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold">Toàn bộ nhà cho thuê</h2>
              <p className="text-gray-600 text-sm mt-1">
                {room.khach} khách · {room.phongNgu} phòng ngủ · {room.giuong} giường ·{" "}
                {room.phongTam} phòng tắm
              </p>
            </div>
            <div className="border-b border-gray-200 py-6">
              <p className="text-gray-700 leading-relaxed">{room.moTa}</p>
            </div>
            <div className="border-b border-gray-200 py-6">
              <h3 className="text-xl font-semibold mb-4">Nơi này có những gì</h3>
              <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-2">
                {room.wifi && (
                  <div className="flex items-center gap-3">
                    <span className="text-xl">✅</span>
                    <span className="text-sm">
                      <span>wifi</span>
                    </span>
                  </div>
                )}

                {room.doXe && (
                  <div className="flex items-center gap-3">
                    <span className="text-xl">✅</span>
                    <span className="text-sm">Đỗ xe miễn phí</span>
                  </div>
                )}

                {room.hoBoi && (
                  <div className="flex items-center gap-3">
                    <span className="text-xl">✅</span>
                    <span className="text-sm">Hồ bơi</span>
                  </div>
                )}

                {room.mayGiat && (
                  <div className="flex items-center gap-3">
                    <span className="text-xl">✅</span>
                    <span className="text-sm">Máy giặt</span>
                  </div>
                )}
              </div>
            </div>
            <div className="py-6">
              <h3 className="text-xl font-semibold mb-4">Vị trí</h3>
              <div className="flex h-48 items-center justify-center rounded-xl bg-gray-200 px-4 text-center text-sm text-gray-500 sm:h-72">
                Bản đồ khu vực {location?.tenViTri}, {location?.tinhThanh}, {location?.quocGia}
              </div>
            </div>
          </div>

          <BookingCard roomId={room.id} price={room.giaTien} maxGuests={room.khach} />
        </div>
      </main>
    </div>
  );
};

export default RoomDetailPage;
