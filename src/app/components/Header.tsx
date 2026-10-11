"use client";
import Link from "next/link";

import React from "react";
import { useAuth } from "@/app/context/AuthContext";

//display different account ctrls depending on login state
const AccountHeader = () => {
  //read shared account state and actions
  const { session, logout, isReady } = useAuth();

  if (!isReady) {
    return <span> Loading...</span>;
  }

  if (!session) {
    return <button>Log in</button>;
  }

  const user = session.content.user;

  return (
    <div>
      <span>Hello, {user.name}</span>

      <Link href="/my-Bookings">My Bookings</Link>

      {user.role === "ADMIN" && <Link href="/admin">Admin</Link>}

      <button onClick={logout}>Log out</button>
    </div>
  );
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <a
          href="/"
          className="flex shrink-0 items-center gap-2 text-rose-500 font-bold text-xl sm:text-2xl"
        >
          <span>🏠</span>
          <span className="hidden min-[380px]:inline">airbnb</span>
        </a>
        <div className="hidden md:flex items-center border border-gray-300 rounded-full shadow-sm px-4 py-2">
          <span className="pr-3 text-sm font-medium">Địa điểm bất kỳ</span>
          <span className="border-l border-gray-200 px-3 text-sm font-medium">
            Thời gian bất kỳ
          </span>
          <span className="border-l border-gray-200 pl-3 text-sm text-gray-500">Thêm khách</span>
          <span className="ml-2 bg-rose-500 text-white rounded-full p-2 text-xs">🔍</span>
        </div>
        <a
          href="/"
          className="flex min-w-0 flex-1 items-center justify-between rounded-full border border-gray-300 px-3 py-2 text-sm shadow-sm md:hidden"
        >
          <span className="truncate">Tìm kiếm phòng</span>
          <span className="ml-2 shrink-0 rounded-full bg-rose-500 p-2 text-xs text-white">🔍</span>
        </a>

        <AccountHeader />

        {/* <div className="relative">
          <button className="flex items-center gap-2 border border-gray-300 rounded-full px-3 py-2 hover:shadow-md transition">
            <span>☰</span>
            <span className="bg-gray-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm">
              👤
            </span>
          </button>
          <div
            id="menu"
            className="hidden absolute top-14 right-0 w-72 bg-white rounded-2xl shadow-lg border border-gray-200 py-2 z-50"
          >
            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm">
              Trung tâm trợ giúp
            </div>
            <div className="border-t border-gray-200 my-1" />
            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm font-semibold">
              Trở thành host
            </div>
            <div className="border-t border-gray-200 my-1" />
            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm">
              Đăng nhập hoặc đăng ký
            </div>
            <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm">Trang quản trị</div>
          </div>
        </div> */}
      </div>
    </header>
  );
};

export default Header;
