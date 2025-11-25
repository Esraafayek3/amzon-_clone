import { ShoppingCart } from "lucide-react";

const CartPage = ({ cart, updateQuantity, removeFromCart, setCurrentPage }) => {
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <div className="bg-gray-100 min-h-screen pb-12">
      <div className="max-w-7xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Shopping Cart</h2>
        {cart.length === 0 ? (
          <div className="bg-white rounded shadow p-12 text-center">
            <ShoppingCart size={64} className="mx-auto mb-4 text-gray-300" />
            <p className="text-xl text-gray-600 mb-2">Your cart is empty</p>
            <p className="text-gray-500 mb-6">Add items to get started</p>
            <button
              onClick={() => setCurrentPage("home")}
              className="bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded font-semibold transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded shadow hover:shadow-lg transition-shadow p-4 flex gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-32 h-32 object-contain flex-shrink-0 bg-white"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/150?text=Product";
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold mb-2 text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="text-2xl font-bold text-red-600 mb-3">
                      ${item.price.toFixed(2)}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border-2 border-gray-300 rounded overflow-hidden">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="px-3 py-1 hover:bg-gray-100 font-bold transition-colors"
                        >
                          -
                        </button>
                        <span className="px-4 py-1 border-x-2 border-gray-300 font-semibold min-w-[50px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="px-3 py-1 hover:bg-gray-100 font-bold transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-600 hover:text-red-700 text-sm font-semibold transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded shadow p-6 sticky top-6">
                <h3 className="text-xl font-bold mb-4 text-gray-800">
                  Order Summary
                </h3>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-gray-700">
                    <span>
                      Items (
                      {cart.reduce((sum, item) => sum + item.quantity, 0)}):
                    </span>
                    <span className="font-semibold">
                      ${getCartTotal().toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping:</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>
                  <div className="border-t-2 pt-3 flex justify-between text-xl font-bold">
                    <span>Total:</span>
                    <span className="text-red-600">
                      ${getCartTotal().toFixed(2)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentPage("checkout")}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 py-3 rounded-lg font-bold text-lg transition-colors shadow"
                >
                  Proceed to Buy
                </button>
                <div className="mt-4 p-3 bg-green-50 rounded text-sm text-center text-green-700 border border-green-200">
                  <p className="font-semibold">
                    ✓ Your order qualifies for FREE Shipping
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
