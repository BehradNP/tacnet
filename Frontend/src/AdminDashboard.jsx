import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import {
  Users,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  LogOut,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const stats = [
  { title: "تعداد پرسنل", value: "5", icon: Users, link: "/admin/staff" },
  { title: "تعداد محصولات", value: "17", icon: ShoppingBag, link: "/admin/products" },
  { title: "کل فروش (ماه)", value: "480,000,000 تومان", icon: DollarSign },
  { title: "رشد فروش", value: "+12%", icon: TrendingUp },
  { title: "کاربران سایت", value: "3", icon: Users, link: "/admin/users" },
];

const salesData = [
  { month: "فروردین", sales: 400 },
  { month: "اردیبهشت", sales: 650 },
  { month: "خرداد", sales: 800 },
  { month: "تیر", sales: 720 },
  { month: "مرداد", sales: 900 },
  { month: "شهریور", sales: 750 },
];

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    img: "",
    desc: "",
    category: "",
  });

  // ✅ اضافه شد: تابع خروج
  const handleLogout = () => {
    localStorage.removeItem("isAdmin"); // پاک کردن وضعیت ورود
    navigate("/login"); // هدایت به صفحه لاگین
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !form.title ||
      !form.price ||
      !form.img ||
      !form.desc ||
      !form.category
    ) {
      alert("لطفاً همه فیلدها را پر کنید ❌");
      return;
    }

    const existing = JSON.parse(localStorage.getItem("products") || "[]");
    const newProduct = {
      id: Date.now(),
      ...form,
      price: parseInt(form.price),
      available: true,
    };
    localStorage.setItem("products", JSON.stringify([...existing, newProduct]));

    alert("✅ محصول اضافه شد!");
    setForm({ title: "", price: "", img: "", desc: "", category: "" });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="flex justify-between items-center bg-white shadow px-6 py-4">
        <h1 className="text-xl font-bold text-slate-800">پنل مدیریت شرکت</h1>

<Link
  to="/admin/add-staff"
  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 
             px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700
             md:px-4 md:py-2 md:text-sm"
>
  + ثبت پرسنل جدید
</Link>



        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
        >
          خروج <LogOut className="h-4 w-4" />
        </button>
      </header>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
         {stats.map((stat, i) => {
    const CardContent = (
      <div className="flex items-center gap-4">
        <div className="rounded-full bg-blue-100 p-3">
          <stat.icon className="h-6 w-6 text-blue-600" />
        </div>
        <div>
          <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
          <div className="text-sm text-slate-500">{stat.title}</div>
        </div>
      </div>
    );

    return stat.link ? (
      <Link
        key={i}
        to={stat.link}
        className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 hover:shadow-md transition block"
      >
        {CardContent}
      </Link>
    ) : (
      <div
        key={i}
        className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
      >
        {CardContent}
      </div>
    );
  })}
      </section>

      {/* Sales Chart */}
      <section className="mx-auto max-w-7xl px-4 py-8 bg-white rounded-2xl shadow">
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          آمار فروش ماهانه
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </section>

      {/* Last Orders */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          آخرین سفارش‌ها
        </h2>
        <div className="overflow-x-auto bg-white rounded-2xl shadow">
          <table className="w-full text-sm text-slate-700">
            <thead className="bg-slate-100 text-slate-600 text-right">
              <tr>
                <th className="px-4 py-3">مشتری</th>
                <th className="px-4 py-3">محصول</th>
                <th className="px-4 py-3">مبلغ</th>
                <th className="px-4 py-3">تاریخ</th>
                <th className="px-4 py-3">وضعیت</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="px-4 py-3">علی محمدی</td>
                <td className="px-4 py-3">لپ‌تاپ Asus ROG</td>
                <td className="px-4 py-3">58,000,000</td>
                <td className="px-4 py-3">1402/06/01</td>
                <td className="px-4 py-3 text-green-600">پرداخت شد</td>
              </tr>
              <tr className="border-t">
                <td className="px-4 py-3">زهرا حسینی</td>
                <td className="px-4 py-3">آیفون 15 پرو</td>
                <td className="px-4 py-3">75,000,000</td>
                <td className="px-4 py-3">1402/06/03</td>
                <td className="px-4 py-3 text-yellow-600">در حال پردازش</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Add Product Form */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="text-lg font-semibold mb-4">افزودن محصول جدید</h2>
          <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder="نام محصول"
              className="border rounded p-2"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <input
              type="number"
              placeholder="قیمت"
              className="border rounded p-2"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
            <input
              type="text"
              placeholder="آدرس تصویر"
              className="border rounded p-2 sm:col-span-2"
              value={form.img}
              onChange={(e) => setForm({ ...form, img: e.target.value })}
            />
            <textarea
              placeholder="توضیحات"
              className="border rounded p-2 sm:col-span-2"
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
            />
            <select
              className="border rounded p-2 sm:col-span-2"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="">انتخاب دسته‌بندی</option>
              <option value="لپ‌تاپ">لپ‌تاپ</option>
              <option value="موبایل">موبایل</option>
              <option value="سرور">سرور</option>
              <option value="نرم‌افزار">نرم‌افزار</option>
              <option value="خدمات ابری">خدمات ابری</option>
            </select>
            <button
              type="submit"
              className="sm:col-span-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              افزودن محصول
            </button>
          </form>
        </div>

        <button
          onClick={() => navigate("/admin/products")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          ویرایش محصولات
        </button>
      </section>
    </div>
  );
}
