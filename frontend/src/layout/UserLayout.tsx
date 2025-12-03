import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function UserLayout() {
  const items = [
    { label: "Products", href: "/user/products" },
    { label: "My Orders", href: "/user/orders" },
  ];

  return (
    <>
      <Navbar user="User" items={items} />
      <Outlet />
    </>
  );
}
