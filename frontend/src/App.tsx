import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";


import LoginPage from "./components/Login";

import AdminLayout from "./layout/AdminLayout";
import AddProduct from "./components/products/AddProduct";
import GetProducts from "./components/products/GetProducts";

import UserLayout from "./layout/UserLayout";
import UserProductsPage from "./components/userComponents/UserProductsPage";
import UserOrdersPage from "./components/userComponents/UserOrderPage";

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [userRole, setUserRole] = useState<"admin" | "user" | "">("");

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            isAuth ? (
              userRole === "admin" ? (
                <Navigate to="/admin/products" />
              ) : (
                <Navigate to="/user/products" />
              )
            ) : (
              <LoginPage setIsAuth={setIsAuth} setUserRole={setUserRole} />
            )
          }
        />

        <Route
          path="/admin"
          element={
            isAuth && userRole === "admin" ? (
              <AdminLayout />
            ) : (
              <Navigate to="/" />
            )
          }
        >
          <Route path="add-product" element={<AddProduct />} />
          <Route path="products" element={<GetProducts />} />
        </Route>

        <Route
          path="/user"
          element={
            isAuth && userRole === "user" ? <UserLayout /> : <Navigate to="/" />
          }
        >
          <Route path="products" element={<UserProductsPage />} />
          <Route path="orders" element={<UserOrdersPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
