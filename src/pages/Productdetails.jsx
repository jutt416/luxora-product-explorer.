import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { dispatch } = useContext(CartContext);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <h2 className="text-center text-2xl py-20">Loading...</h2>;
  }

  if (error) {
    return <h2 className="text-center text-red-600 py-20">{error}</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 grid grid-cols-1 md:grid-cols-2 gap-10">

        <div className="flex items-center justify-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full max-h-96 object-contain"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 leading-relaxed mb-5">
            {product.description}
          </p>

          <h2 className="text-3xl font-bold text-blue-600 mb-4">
            ${product.price}
          </h2>

          <p className="text-gray-700 mb-3">
            Category: {product.category}
          </p>

          <p className="text-gray-700 mb-6">
            Rating: ⭐ {product.rating}
          </p>

          <button
            onClick={() =>
              dispatch({
                type: "ADD_TO_CART",
                payload: product
              })
            }
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;
