import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, User } from "lucide-react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "1234") {
      localStorage.setItem("isAdmin", "true");
      navigate("/admin");
    } else {
      alert("❌ نام کاربری یا رمز عبور اشتباه است!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 px-4">
      <div className="relative w-full max-w-md">
        {/* پس‌زمینه */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-600 to-blue-400 shadow-xl transform rotate-2"></div>

        {/* کارت لاگین */}
        <div className="relative bg-white rounded-3xl shadow-xl p-8">
          <h1 className="text-2xl font-bold text-center text-slate-800">
            ورود مدیر
          </h1>
          <p className="text-center text-slate-500 mt-2 mb-6 text-sm">
            لطفاً اطلاعات ورود خود را وارد کنید
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
              <input
                type="text"
                placeholder="نام کاربری"
                className="w-full rounded-xl border border-slate-300 pl-10 pr-3 py-2 text-sm focus:ring-4 focus:ring-blue-500/20 outline-none"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
              <input
                type="password"
                placeholder="رمز عبور"
                className="w-full rounded-xl border border-slate-300 pl-10 pr-3 py-2 text-sm focus:ring-4 focus:ring-blue-500/20 outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition transform text-white py-2 rounded-xl font-semibold shadow"
            >
              ورود
            </button>
          </form>

          {/* راهنمای ورود */}
          {/* <div className="mt-6 text-xs text-slate-500 text-center">
            <p>نام کاربری: <span className="font-semibold">admin</span></p>
            <p>رمز عبور: <span className="font-semibold">1234</span></p>
          </div> */}
        </div>
      </div>
    </div>
  );
}
