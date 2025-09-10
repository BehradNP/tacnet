// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import CorporateSite_withShop from "./CorporateSite_withShop";
import ShopPage from "./ShopPage";
import AdminDashboard from "./AdminDashboard";
import ProductManager from "./ProductManager";
import Login from "./Login";
import { CartProvider } from "./CartContext";
import Register from "./Register";
import LoginUser from "./LoginUser";
import UserList from "./UserList";
import StaffList from "./StaffList";
import ProductList from "./ProductList";
import AddStaff from "./AddStaff";
import AddUser from "./AddUser"; // 👈 ایمپورت صفحه افزودن کاربر

// ✅ یک کامپوننت محافظ مسیر (Protected Route)
function PrivateRoute({ children }) {
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  return isAdmin ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          {/* صفحات عمومی */}
          <Route path="/" element={<CorporateSite_withShop />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login-user" element={<LoginUser />} />

          {/* مدیریت کاربران و پرسنل */}
          <Route path="/admin/users" element={<UserList />} />
          <Route path="/admin/add-user" element={<AddUser />} /> {/* 👈 مسیر افزودن کاربر */}
          <Route path="/admin/staff" element={<StaffList />} />
          <Route path="/admin/add-staff" element={<AddStaff />} />

          {/* مدیریت محصولات */}
          <Route path="/admin/products" element={<ProductList />} />

          {/* مسیرهای محافظت‌شده */}
          <Route
            path="/admin"
            element={
              <PrivateRoute>
                <AdminDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/products/manage"
            element={
              <PrivateRoute>
                <ProductManager />
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
