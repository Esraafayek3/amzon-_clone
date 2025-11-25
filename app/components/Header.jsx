import React, { useState } from "react";
import { ShoppingCart, Heart, Search, MapPin, Menu } from "lucide-react";

const Header = ({ wishlist, cart, setCurrentPage, products, setFilteredProducts }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (!value.trim()) {
      // لو الفيلد فاضي رجع كل المنتجات
      setFilteredProducts(products);
    } else {
      // فلترة المنتجات بناءً على البحث
      const filtered = products.filter(product =>
        product.title.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <header className="bg-gray-900 text-white">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-4">
          <div
            className="text-2xl font-bold cursor-pointer"
            onClick={() => setCurrentPage("home")}
          >
            <span className="text-white">amazon</span>
            <span className="text-orange-400">.eg</span>
          </div>
          <div className="flex items-center gap-1 text-sm cursor-pointer hover:p-1">
            <MapPin size={16} />
            <div>
              <div className="text-xs text-gray-300">Deliver to</div>
              <div className="font-bold">Egypt</div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 mx-4 max-w-2xl">
          <div className="flex">
            <select className="bg-gray-200 text-gray-800 px-2 rounded-l border-none outline-none text-sm">
              <option>All</option>
            </select>
            <input
              type="text"
              placeholder="Search Amazon.eg"
              className="flex-1 px-4 py-2 outline-none text-gray-900"
              value={searchTerm}
              onChange={handleSearch}
            />
            <button className="bg-orange-400 px-4 rounded-r hover:bg-orange-500">
              <Search size={20} className="text-gray-900" />
            </button>
          </div>
        </div>

        {/* Wishlist & Cart */}
        <div className="flex items-center gap-6">
          <div className="text-sm cursor-pointer hover:p-1">
            <div className="text-xs">Hello, sign in</div>
            <div className="font-bold">Account & Lists</div>
          </div>

          <div
            className="text-sm cursor-pointer hover:p-2 relative"
            onClick={() => setCurrentPage("wishlist")}
          >
            <Heart size={24} fill={wishlist.length > 0 ? "" : "none"} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </div>

          <div
            className="cursor-pointer hover:outline-1 hover:outline-white p-2 relative"
            onClick={() => setCurrentPage("cart")}
          >
            <ShoppingCart size={28} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
            <div className="text-sm font-bold">Cart</div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 px-4 py-2 flex items-center gap-4 text-sm">
        <div className="flex items-center gap-1 cursor-pointer hover:outline-1 hover:outline-white p-1">
          <Menu size={20} />
          <span>All</span>
        </div>
        <span className="cursor-pointer hover:outline-1 hover:outline-white p-1">Todays Deals</span>
        <span className="cursor-pointer hover:outline-1 hover:outline-white p-1">Customer Service</span>
        <span className="cursor-pointer hover:outline-1 hover:outline-white p-1">Registry</span>
        <span className="cursor-pointer hover:outline-1 hover:outline-white p-1">Gift Cards</span>
        <span className="cursor-pointer hover:outline-1 hover:outline-white p-1">Sell</span>
      </div>
    </header>
  );
};

export default Header;
