// src/StaffList.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function StaffList() {
  const navigate = useNavigate();
  const handleBack = () => navigate("/admin");

  // داده نمونه برای پرسنل
  const staff = [
    { id: 1, firstName: "علی", lastName: "رضایی", age: 32, role: "توسعه‌دهنده ارشد", salary: "25,000,000 تومان" },
    { id: 2, firstName: "زهرا", lastName: "محمدی", age: 28, role: "طراح UI/UX", salary: "20,000,000 تومان" },
    { id: 3, firstName: "رضا", lastName: "احمدی", age: 35, role: "مدیر پروژه", salary: "30,000,000 تومان" },
    { id: 4, firstName: "مریم", lastName: "کاظمی", age: 30, role: "کارشناس شبکه", salary: "18,000,000 تومان" },
    { id: 5, firstName: "حسین", lastName: "مرادی", age: 40, role: "مدیر فنی", salary: "35,000,000 تومان" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* هدر + دکمه بازگشت */}
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">لیست پرسنل شرکت</h1>
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900"
        >
          بازگشت به داشبورد <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* جدول پرسنل */}
      <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-slate-700">
          <thead>
            <tr className="border-b">
              <th className="py-2 px-3 text-right">نام</th>
              <th className="py-2 px-3 text-right">نام خانوادگی</th>
              <th className="py-2 px-3 text-right">سن</th>
              <th className="py-2 px-3 text-right">سمت</th>
              <th className="py-2 px-3 text-right">دستمزد ماهانه</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => (
              <tr key={s.id} className="border-b last:border-0">
                <td className="py-2 px-3">{s.firstName}</td>
                <td className="py-2 px-3">{s.lastName}</td>
                <td className="py-2 px-3">{s.age}</td>
                <td className="py-2 px-3">{s.role}</td>
                <td className="py-2 px-3">{s.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
