import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function LoginUser() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.username === username && user.password === password) {
      alert(`✅ خوش آمدید ${user.username}`);
      navigate("/"); // برگشت به صفحه اصلی
    } else {
      alert("❌ نام کاربری یا رمز عبور اشتباه است");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 px-4">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-xl font-bold text-center text-slate-800">ورود کاربر</h1>
        <form onSubmit={handleLogin} className="space-y-4 mt-6">
          <input
            type="text"
            placeholder="نام کاربری"
            className="w-full border rounded p-2"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="رمز عبور"
            className="w-full border rounded p-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            ورود
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 mt-4">
          حسابی ندارید؟{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            ثبت‌نام
          </Link>
        </p>
      </div>
    </div>
  );
}
