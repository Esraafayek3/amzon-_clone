import { Heart } from 'lucide-react';
const WishlistPage = ({ wishlist, addToCart, removeFromWishlist, setCurrentPage }) => (
  <div className="bg-gray-100 min-h-screen pb-12">
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Wishlist</h2>
      {wishlist.length === 0 ? (
        <div className="bg-white rounded shadow p-12 text-center">
          <Heart size={64} className="mx-auto mb-4 text-gray-300" />
          <p className="text-xl text-gray-600 mb-2">Your wishlist is empty</p>
          <p className="text-gray-500 mb-6">Save items you love for later</p>
          <button
            onClick={() => setCurrentPage('home')}
            className="bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded font-semibold transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map(product => (
            <div key={product.id} className="bg-white rounded shadow hover:shadow-xl transition-shadow p-4">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-contain mb-4 bg-white"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/200?text=Product+Image';
                }}
              />
              <h3 className="font-semibold text-sm mb-2 line-clamp-2 min-h-[40px]">
                {product.title}
              </h3>
              <div className="text-2xl font-bold text-red-600 mb-4">
                ${product.price.toFixed(2)}
              </div>
              <button
                onClick={() => {
                  addToCart(product);
                  removeFromWishlist(product.id);
                }}
                className="w-full bg-yellow-400 hover:bg-yellow-500 py-2 rounded font-semibold mb-2 transition-colors"
              >
                Add to Cart
              </button>
              <button
                onClick={() => removeFromWishlist(product.id)}
                className="w-full bg-white border-2 border-gray-300 hover:bg-gray-100 py-2 rounded transition-colors"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);
export default WishlistPage;