import Header from "./components/Header";
import Category from "./components/Category";
import { getLocations, getRooms } from "./lib/api";
import RoomCard from "./components/RoomCard";

export default async function Home() {
  // call API để lấy danh sách phòng

  const [rooms, locations] = await Promise.all([getRooms(1, 10), getLocations()]);
  const listRoom = rooms.content.data;
  // filter location theo mã vị trí
  const listLocation = locations.content;
  // dùng object Map để map mã vị trí sang tên vị trí
  const locationMap = new Map(listLocation.map((l) => [l.id, l]));
  // {
  //   1: { id: 1, tenViTri: 'Hồ Chí Minh', tinhThanh: 'Hồ Chí Minh', quocGia: 'Việt Nam' },
  //   2: { id: 2, tenViTri: 'Hà Nội', tinhThanh: 'Hà Nội', quocGia: 'Việt Nam' },
  //   3: { id: 3, tenViTri: 'Đà Nẵng', tinhThanh: 'Đà Nẵng', quocGia: 'Việt Nam' },
  // }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Category />
      {/* dùng hàm map để render list room */}
      <main className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-x-4 gap-y-8 px-4 py-6 min-[480px]:grid-cols-2 sm:px-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-x-6 xl:gap-y-10">
        {listRoom.map((room) => (
          <RoomCard key={room.id} room={room} location={locationMap.get(room.maViTri)} />
        ))}
      </main>
    </div>
  );
}
