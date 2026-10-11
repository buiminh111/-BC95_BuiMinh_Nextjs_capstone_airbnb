"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/app/lib/api";
import { useAuth } from "@/app/context/AuthContext";

const LoginPage = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Access the login function from AuthContext
  const { login } = useAuth();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    try {
      setIsLoading(true);

      const session = await signIn(email, password);

      //OLD:
      // setSession() saves the returned user and token in localStorage and a cookie.
      //setSession(session);

      //NEW:
      login(session); // Use the login function from AuthContext to save the session

      //allowing the user to return to the same room after login.
      const nextPath = new URLSearchParams(window.location.search).get("next");

      const safeNextPath = nextPath?.startsWith("/") ? nextPath : "/";

      router.push(safeNextPath);
      router.refresh();
    } catch (loginError) {
      console.error("Login failed:", loginError);
      setError("Email hoặc mật khẩu không đúng.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8 sm:px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-5 shadow-lg sm:p-8"
      >
        <h1 className="text-2xl font-semibold mb-2">Đăng nhập</h1>

        <p className="text-sm text-gray-500 mb-6">
          Đăng nhập để tiếp tục đặt phòng.
        </p>

        <label className="block mb-4">
          <span className="block text-sm font-medium mb-1">Email</span>

          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-rose-500"
          />
        </label>

        <label className="block mb-4">
          <span className="block text-sm font-medium mb-1">Mật khẩu</span>

          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-rose-500"
          />
        </label>

        {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-rose-500 py-3 font-semibold text-white disabled:opacity-60"
        >
          {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
        <button
          type="button"
          onClick={() => router.push(`/register${window.location.search}`)}
          className="mt-4 w-full text-sm font-medium text-rose-600"
        >
          Chưa có tài khoản? Đăng ký
        </button>
      </form>
    </main>
  );
};

export default LoginPage;
