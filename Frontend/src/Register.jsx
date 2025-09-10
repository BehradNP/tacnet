import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.username || !form.phone || !form.password || !form.confirmPassword) {
      alert("❌ لطفاً همه فیلدها را پر کنید");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("❌ رمز عبور و تکرار آن مطابقت ندارند");
      return;
    }

    // ذخیره در localStorage
    localStorage.setItem(
      "user",
      JSON.stringify({ username: form.username, phone: form.phone, password: form.password })
    );

    alert("✅ ثبت‌نام با موفقیت انجام شد");
    navigate("/login-user");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 px-4">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-xl font-bold text-center text-slate-800">ثبت‌نام کاربر</h1>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <input
            type="text"
            placeholder="نام کاربری"
            className="w-full border rounded p-2"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <input
            type="text"
            placeholder="شماره تماس"
            className="w-full border rounded p-2"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <input
            type="password"
            placeholder="رمز عبور"
            className="w-full border rounded p-2"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <input
            type="password"
            placeholder="تکرار رمز عبور"
            className="w-full border rounded p-2"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            ثبت‌نام
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 mt-4">
          قبلاً ثبت‌نام کرده‌اید؟{" "}
          <Link to="/login-user" className="text-blue-600 hover:underline">
            ورود
          </Link>
        </p>
      </div>
    </div>
  );
}
