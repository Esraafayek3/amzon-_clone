import ProductCard from "./ProductCard";

const HomePage = ({
  products,
  loading,
  addToCart,
  addToWishlist,
  wishlist,
}) => (
  <div className="bg-gray-100 min-h-screen pb-12">
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Featured Products
      </h2>

      {loading && (
        <div className="text-center py-20">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      )}

      {!loading && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              addToWishlist={addToWishlist}  // now toggle wishlist
              isInWishlist={wishlist.some((item) => item.id === product.id)}
            />
          ))}
        </div>
      )}
    </div>
  </div>
);

export default HomePage;
