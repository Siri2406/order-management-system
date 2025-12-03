import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AdminLayout() {
  const items = [
    { label: "Add Product", href: "/admin/add-product" },
    { label: "Get Products", href: "/admin/products" },
  ];

  return (
    <>
      <Navbar user="Admin" items={items} />
      <Outlet />
    </>
  );
}
