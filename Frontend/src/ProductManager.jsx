import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("products") || "[]");
    setProducts(stored);
  }, []);

  const saveChanges = (updated) => {
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };

  const updateField = (id, field, value) => {
    const updated = products.map((p) =>
      p.id === id ? { ...p, [field]: value } : p
    );
    saveChanges(updated);
  };

  const deleteProduct = (id) => {
    const updated = products.filter((p) => p.id !== id);
    saveChanges(updated);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">مدیریت محصولات</h1>
        <button
          onClick={() => navigate("/admin")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          بازگشت به داشبورد
        </button>
      </div>

      {/* Products List */}
      {products.length === 0 ? (
        <p className="text-slate-600">هیچ محصولی موجود نیست.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-xl shadow p-4 flex flex-col"
            >
              <input
                className="border rounded p-2 mb-2"
                value={p.title}
                onChange={(e) => updateField(p.id, "title", e.target.value)}
              />
              <input
                type="number"
                className="border rounded p-2 mb-2"
                value={p.price}
                onChange={(e) => updateField(p.id, "price", e.target.value)}
              />
              <input
                className="border rounded p-2 mb-2"
                value={p.img}
                onChange={(e) => updateField(p.id, "img", e.target.value)}
              />
              <textarea
                className="border rounded p-2 mb-2"
                value={p.desc}
                onChange={(e) => updateField(p.id, "desc", e.target.value)}
              />
              <select
                className="border rounded p-2 mb-2"
                value={p.category}
                onChange={(e) => updateField(p.id, "category", e.target.value)}
              >
                <option value="لپ‌تاپ">لپ‌تاپ</option>
                <option value="موبایل">موبایل</option>
                <option value="سرور">سرور</option>
                <option value="نرم‌افزار">نرم‌افزار</option>
                <option value="خدمات ابری">خدمات ابری</option>
              </select>
              <button
                onClick={() => deleteProduct(p.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 mt-2"
              >
                حذف محصول
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
