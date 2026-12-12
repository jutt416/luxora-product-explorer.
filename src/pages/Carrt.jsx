import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, dispatch } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-gray-600">
          Your cart is empty!
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold mb-8 text-gray-900">
          Shopping Cart
        </h1>

        {cart.map(item => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-5 mb-5 flex flex-col sm:flex-row items-center gap-6"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-28 h-28 object-contain"
            />

            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-xl font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="text-blue-600 font-bold mt-2">
                ${item.price}
              </p>

              <div className="flex items-center justify-center sm:justify-start gap-3 mt-4">
                <button
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_QUANTITY",
                      payload: {
                        id: item.id,
                        quantity: item.quantity - 1
                      }
                    })
                  }
                  className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                >
                  -
                </button>

                <span className="font-semibold">
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    dispatch({
                      type: "UPDATE_QUANTITY",
                      payload: {
                        id: item.id,
                        quantity: item.quantity + 1
                      }
                    })
                  }
                  className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={() =>
                dispatch({
                  type: "REMOVE_FROM_CART",
                  payload: item.id
                })
              }
              className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        ))}

        <div className="bg-white rounded-xl shadow-md p-6 text-right">
          <h2 className="text-2xl font-bold text-gray-900">
            Total: ${totalPrice.toFixed(2)}
          </h2>
        </div>

      </div>
    </div>
  );
}

export default Cart;