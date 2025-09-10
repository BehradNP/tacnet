import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./services/api";

export default function AddUser() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users", {
        username,
        phoneNumber,
        passwordHash: password, // 👈 بعدا میشه هش
      });
      alert("کاربر با موفقیت اضافه شد ✅");
      navigate("/admin/users");
    } catch (err) {
      console.error(err);
      alert("خطا در افزودن کاربر ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md bg-white shadow rounded-xl p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          ثبت کاربر جدید
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="نام کاربری"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-lg border border-slate-300 p-2 text-sm"
            required
          />
          <input
            type="text"
            placeholder="شماره تماس"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="w-full rounded-lg border border-slate-300 p-2 text-sm"
            required
          />
          <input
            type="password"
            placeholder="رمز عبور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-slate-300 p-2 text-sm"
            required
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2 text-white text-sm font-semibold hover:bg-blue-700"
          >
            ثبت
          </button>
        </form>

        <button
          onClick={() => navigate(-1)}
          className="mt-4 w-full rounded-lg bg-gray-200 py-2 text-sm font-semibold text-slate-700 hover:bg-gray-300"
        >
          بازگشت
        </button>
      </div>
    </div>
  );
}
