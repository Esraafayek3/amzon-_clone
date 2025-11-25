const CheckoutPage = ({ cart, setCurrentPage, showToast }) => {
  const getCartTotal = () =>
    cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const handlePayment = () => {
    showToast("Payment Successful!");

    setTimeout(() => setCurrentPage("home"), 2000);
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-6">
      <div className="bg-white rounded shadow-lg p-8 w-full max-w-lg">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Checkout</h2>

        {cart.length === 0 ? (
          <p className="text-gray-600 mb-4">Your cart is empty.</p>
        ) : (
          <>
            <div className="mb-6">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between mb-2">
                  <span>
                    {item.title} x {item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between text-xl font-bold mb-6">
              <span>Total:</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>

            <button
              onClick={handlePayment} 
              className="w-full bg-yellow-500 hover:bg-yellow-600 py-3 rounded-lg font-bold text-lg text-white transition-colors shadow"
            >
              Pay Now
            </button>
            <button
              onClick={() => setCurrentPage("cart")}
              className="w-full mt-4 bg-gray-300 hover:bg-gray-400 py-2 rounded font-semibold text-gray-800 transition-colors"
            >
              Back to Cart
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
