"use client";

type RoomErrorProps = {
  error: Error;
  reset: () => void;
};

const RoomError = ({ error, reset }: RoomErrorProps) => {
  console.error("Room loading failed:", error);

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold mb-2">Không thể tải phòng</h1>

        <p className="text-gray-600 mb-6">Đã xảy ra lỗi khi tải thông tin phòng.</p>

        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-rose-500 px-6 py-3 font-semibold text-white"
        >
          Thử lại
        </button>
      </div>
    </main>
  );
};

export default RoomError;
