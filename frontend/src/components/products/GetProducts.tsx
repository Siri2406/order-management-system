import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import axios from "axios";

interface Product {
  product_id: string;
  name: string;
  price: number;
  stock: number;
}

const GetProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:8000/products/getProducts");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const columns = [
    { name: "ID", selector: (row: Product) => row.product_id, sortable: true },
    { name: "Name", selector: (row: Product) => row.name, sortable: true },
    { name: "Price", selector: (row: Product) => row.price, sortable: true },
    { name: "Stock", selector: (row: Product) => row.stock, sortable: true },
  ];

  return (
    <div className="h-screen w-[900px] mx-auto mt-20">
      <h2 className="text-xl font-bold mb-4">Products</h2>
      <DataTable
        columns={columns}
        data={products}
        progressPending={loading}
        pagination
        highlightOnHover
      />
    </div>
  );
};

export default GetProducts;
