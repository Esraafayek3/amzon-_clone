import { Heart } from 'lucide-react';

const ProductCard = ({ product, addToCart, addToWishlist, isInWishlist }) => (
  <div className="bg-white rounded shadow hover:shadow-xl transition-shadow duration-300 p-4 flex flex-col">
    <div className="relative mb-4 bg-white">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-contain"
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/200?text=Product+Image';
        }}
      />
    </div>
    <h3 className="font-semibold text-sm mb-2 line-clamp-2 min-h-[40px]">
      {product.title}
    </h3>
    <div className="flex items-center gap-1 mb-2">
      <div className="flex text-yellow-500">
        {[...Array(5)].map((_, i) => (
          <span key={i}>
            {i < Math.floor(product.rating?.rate || 4) ? '★' : '☆'}
          </span>
        ))}
      </div>
      <span className="text-sm text-gray-600">({product.rating?.count || 0})</span>
    </div>
    <div className="text-2xl font-bold text-red-600 mb-4">
      ${product.price.toFixed(2)}
    </div>
    <div className="mt-auto flex gap-2">
      <button
        onClick={() => addToCart(product)}
        className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-gray-900 py-2 rounded font-semibold text-sm transition-colors"
      >
        Add to Cart
      </button>
      <button
        onClick={() => addToWishlist(product)}
        className="p-2 border-2 border-gray-300 rounded hover:bg-gray-100 transition-colors"
      >
        <Heart 
          size={20} 
          fill={isInWishlist ? '#ff6b6b' : 'none'}
          className={isInWishlist ? 'text-red-500' : 'text-gray-600'}
        />
      </button>
    </div>
  </div>
);

export default ProductCard; 
