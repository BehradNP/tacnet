// src/ProductList.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ProductList() {
  const navigate = useNavigate();
  const handleBack = () => navigate("/admin");

  // داده نمونه محصولات بر اساس دسته‌بندی
  const products = {
    "لپ‌تاپ": [
      { id: 1, title: "لپ‌تاپ Dell XPS 13", price: "55,000,000 تومان" },
      { id: 2, title: "لپ‌تاپ Apple MacBook Pro", price: "80,000,000 تومان" },
      { id: 3, title: "لپ‌تاپ ASUS ZenBook", price: "47,000,000 تومان" },
    ],
    "موبایل": [
      { id: 4, title: "آیفون 14 پرو مکس", price: "70,000,000 تومان" },
      { id: 5, title: "سامسونگ Galaxy S23", price: "58,000,000 تومان" },
      { id: 6, title: "شیائومی 13T Pro", price: "32,000,000 تومان" },
    ],
    "سرور": [
      { id: 7, title: "HP ProLiant DL380", price: "120,000,000 تومان" },
      { id: 8, title: "Dell PowerEdge R740", price: "135,000,000 تومان" },
    ],
    "نرم‌افزار": [
      { id: 9, title: "لایسنس Microsoft Office 365", price: "5,000,000 تومان" },
      { id: 10, title: "Adobe Creative Cloud", price: "12,000,000 تومان" },
    ],
    "خدمات ابری": [
      { id: 11, title: "هاست ابری 100GB", price: "1,500,000 تومان" },
      { id: 12, title: "سرور ابری 8Core / 16GB RAM", price: "4,200,000 تومان" },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* هدر + دکمه بازگشت */}
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">لیست محصولات</h1>
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900"
        >
          بازگشت به داشبورد <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* نمایش محصولات بر اساس دسته‌بندی */}
      <div className="space-y-8">
        {Object.entries(products).map(([category, items]) => (
          <div key={category} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-lg font-bold text-slate-800 mb-4">{category}</h2>
            <table className="w-full text-sm text-slate-700">
              <thead>
                <tr className="border-b">
                  <th className="py-2 px-3 text-right">نام محصول</th>
                  <th className="py-2 px-3 text-right">قیمت</th>
                </tr>
              </thead>
              <tbody>
                {items.map((p) => (
                  <tr key={p.id} className="border-b last:border-0">
                    <td className="py-2 px-3">{p.title}</td>
                    <td className="py-2 px-3">{p.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
