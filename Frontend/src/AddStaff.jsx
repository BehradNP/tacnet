// src/AddStaff.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function AddStaff() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    role: "",
    salary: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const staffList = JSON.parse(localStorage.getItem("staff")) || [];
    const newStaff = { id: Date.now(), ...formData };
    localStorage.setItem("staff", JSON.stringify([...staffList, newStaff]));

    alert("پرسنل جدید با موفقیت ثبت شد ✅");
    navigate("/admin/staff");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        {/* هدر + دکمه بازگشت */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-800">ثبت پرسنل جدید</h1>
          <button
            onClick={() => navigate("/admin")}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900"
          >
            بازگشت به داشبورد <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* فرم ثبت پرسنل */}
        <form
          onSubmit={handleSubmit}
          className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
        >
          <div className="grid grid-cols-1 gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="نام"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="lastName"
              placeholder="نام خانوادگی"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              name="age"
              placeholder="سن"
              value={formData.age}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="role"
              placeholder="سمت"
              value={formData.role}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="salary"
              placeholder="دستمزد ماهانه"
              value={formData.salary}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              ثبت پرسنل
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
