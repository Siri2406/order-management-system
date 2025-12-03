import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../card/ProductCard";

interface Product {
  product_id: string;
  name: string;
  price: number;
  stock: number;
  image_url?: string;
}

const UserProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/products/getProducts")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleOrder = (productName: string, quantity: number) => {
    axios
      .post("http://localhost:8000/orders/", {
        name: productName,
        quantity,
      })
      .then(() => {
        alert(`Order Placed! Quantity: ${quantity}`);
      })
      .catch((err) =>
        alert(err.response?.data?.detail || "Error placing order")
      );
  };
  return (
    <div className="ml-20 mt-8">
      <h2 className="text-2xl font-bold mb-4">Available Products</h2>

      <div className="flex flex-wrap gap-10">
        {products.map((p) => (
          <ProductCard
            key={p.product_id}
            name={p.name}
            price={p.price}
            stock={p.stock}
            imageUrl={p.image_url}
            onSelect={(quantity) => handleOrder(p.name, quantity)}
          />
        ))}
      </div>
    </div>
  );
};

export default UserProductsPage;
