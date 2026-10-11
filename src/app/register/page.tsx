"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/app/lib/api";
import { useAuth } from "@/app/context/AuthContext";
const RegisterPage = () => {
  const router = useRouter();

  const { login } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [birthday, setBirthday] = useState("");
  const [gender, setGender] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    try {
      setIsLoading(true);

      const [year, month, day] = birthday.split("-");
      const apiBirthday = `${day}/${month}/${year}`;

      await signUp({
        name,
        email,
        password,
        phone,
        birthday: apiBirthday,
        gender,
      });

      const session = await signIn(email, password);
      login(session);

      const nextPath = new URLSearchParams(window.location.search).get("next");

      const safeNextPath = nextPath?.startsWith("/") ? nextPath : "/";

      router.push(safeNextPath);
      router.refresh();
    } catch (registrationError) {
      console.error("Registration failed:", registrationError);

      setError("Không thể đăng ký. Email có thể đã được sử dụng.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8 sm:px-6 sm:py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-5 shadow-lg sm:p-8"
      >
        <h1 className="text-2xl font-semibold mb-2">Đăng ký</h1>

        <p className="text-sm text-gray-500 mb-6">Tạo tài khoản để đặt phòng.</p>

        <label className="block mb-4">
          <span className="block text-sm font-medium mb-1">Họ và tên</span>

          <input
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </label>

        <label className="block mb-4">
          <span className="block text-sm font-medium mb-1">Email</span>

          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </label>

        <label className="block mb-4">
          <span className="block text-sm font-medium mb-1">Mật khẩu</span>

          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </label>

        <label className="block mb-4">
          <span className="block text-sm font-medium mb-1">Số điện thoại</span>

          <input
            type="tel"
            required
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </label>

        <label className="block mb-4">
          <span className="block text-sm font-medium mb-1">Ngày sinh</span>

          <input
            type="date"
            required
            value={birthday}
            onChange={(event) => setBirthday(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          />
        </label>

        <label className="block mb-6">
          <span className="block text-sm font-medium mb-1">Giới tính</span>

          <select
            value={String(gender)}
            onChange={(event) => setGender(event.target.value === "true")}
            className="w-full rounded-lg border border-gray-300 px-3 py-2"
          >
            <option value="true">Nam</option>
            <option value="false">Nữ</option>
          </select>
        </label>

        {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-rose-500 py-3 font-semibold text-white disabled:opacity-60"
        >
          {isLoading ? "Đang tạo tài khoản..." : "Đăng ký"}
        </button>
      </form>
    </main>
  );
};

export default RegisterPage;
