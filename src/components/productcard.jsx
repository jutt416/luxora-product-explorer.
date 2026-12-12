import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { dispatch } = useContext(CartContext);

  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-contain mb-4"
      />

      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        {product.title}
      </h3>

      <p className="text-xl font-bold text-blue-600 mb-4">
        ${product.price}
      </p>

      <Link
        to={`/product/${product.id}`}
        className="block text-center bg-gray-100 text-gray-800 py-2 rounded-lg mb-3 hover:bg-gray-200"
      >
        View Details
      </Link>

      <button
        onClick={() =>
          dispatch({
            type: "ADD_TO_CART",
            payload: product
          })
        }
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
