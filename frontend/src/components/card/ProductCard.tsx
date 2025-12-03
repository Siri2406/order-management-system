import React, { useState } from "react";

interface ProductCardProps {
  name: string;
  price: number;
  stock: number;
  imageUrl?: string;
  onSelect?: (quantity: number) => void; 
  buttonLabel?: string; 
}

const ProductCard: React.FC<ProductCardProps> = ({
  name,
  price,
  stock,
  imageUrl,
  onSelect,
  buttonLabel = "Order",
}) => {
  const [quantity, setQuantity] = useState(1);

  const handleClick = () => {
    if (onSelect) {
      onSelect(quantity);
      setQuantity(1); 
    }
  };

  const increment = () => {
    if (quantity < stock) setQuantity(quantity + 1);
    else setQuantity(0)
  };

  const decrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  return (
    <div className="border rounded-lg shadow-md p-4 w-80  bg-white">
      <img
        src={imageUrl || "https://via.placeholder.com/150"}
        alt={name}
        className="w-full h-20 object-cover rounded"
      />
      <h3 className="text-lg font-semibold mt-2">{name}</h3>
      <p className="text-gray-700 font-medium">₹{price}</p>
      <p className={stock > 0 ? "text-green-600" : "text-red-600"}>
        {stock > 0 ? "In Stock" : "Out of Stock"}
      </p>

      {stock > 0 && onSelect && (
        <div className="mt-3 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={decrement}
              className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              -
            </button>
            <span className="px-3 py-1 border rounded w-10 text-center">
              {quantity}
            </span>
            <button
              onClick={increment}
              className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              +
            </button>
          </div>

          <button
            onClick={handleClick}
            className="w-full bg-yellow-600 text-white px-3 py-2 rounded hover:bg-yellow-500"
          >
            {buttonLabel}
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
