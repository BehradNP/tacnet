import React from "react";
import { useNavigate, Link } from "react-router-dom";

export default function UserList() {
  const navigate = useNavigate();

  // نمونه دیتای تستی کاربرها
  const users = [
    { id: 1, username: "ali2025", phone: "09121234567" },
    { id: 2, username: "sara_it", phone: "09351234567" },
    { id: 3, username: "hamed_dev", phone: "09211234567" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow rounded-xl p-6">
        {/* هدر صفحه */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-800">لیست کاربران سایت</h2>

          <div className="flex gap-3">
            {/* دکمه افزودن کاربر جدید */}
            <Link
              to="/admin/add-user"
              className="rounded-xl bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700"
            >
              + افزودن کاربر جدید
            </Link>

            {/* دکمه بازگشت */}
            <button
              onClick={() => navigate(-1)}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
            >
              بازگشت
            </button>
          </div>
        </div>

        {/* جدول کاربران */}
        <table className="w-full border border-slate-200 text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3 border-b text-right">#</th>
              <th className="p-3 border-b text-right">نام کاربری</th>
              <th className="p-3 border-b text-right">شماره تماس</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50">
                <td className="p-3 border-b">{u.id}</td>
                <td className="p-3 border-b">{u.username}</td>
                <td className="p-3 border-b">{u.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
