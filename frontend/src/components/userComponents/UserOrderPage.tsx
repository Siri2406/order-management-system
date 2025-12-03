import { useEffect, useState } from "react";
import axios from "axios";

interface Order {
  order_id: string;
  name: string;
  quantity: number;
  status: string;
  created_at: string;
}

const UserOrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  const fetchOrders = () => {
    axios
      .get("http://localhost:8000/orders/")
      .then((res) => setOrders(res.data))

      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancel = (order_id: string) => {
    axios
      .put(`http://localhost:8000/orders/cancel/${order_id}`)
      .then(() => fetchOrders())
      .catch((err) =>
        alert(err.response?.data?.detail || "Error cancelling order")
      );
  };

  return (
    <div className="max-w-5xl mx-auto mt-15">
      <h2 className="text-2xl font-bold mb-4">My Orders</h2>
      <div className="overflow-y-auto max-h-[600px]">
        <table className="border-0 w-full text-left">
          <thead>
            <tr>
              <th className="border-0 px-2 py-2">Product</th>
              <th className="border-0 px-2 py-2">Qty</th>
              <th className="border-0 px-2 py-2">Status</th>
            </tr>
          </thead>

          <tbody className="">
            {orders.map((o) => (
              <tr key={o.order_id}>
                <td className="border-0 px-2 py-2">{o.name}</td>
                <td className="border-0 px-2 py-3">{o.quantity}</td>
                <td
                  className={`border-0 px-2 py-2 ${
                    o.status == "cancelled" ? "text-red-400" : "text-black"
                  }`}
                >
                  {o.status}
                </td>

                <td className="border-0 px-2 py-2">
                  {o.status !== "cancelled" && (
                    <button
                      onClick={() => handleCancel(o.order_id)}
                      className="bg-yellow-600 hover:bg-yellow-500 text-white px-2 py-1 rounded"
                    >
                      Order Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserOrdersPage;
