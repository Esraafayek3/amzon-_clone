"use client";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import CartPage from "./components/CartPage";
import WishlistPage from "./components/WishlistPage";
import CheckoutPage from "./components/CheckoutPage";

export default function AmazonClone() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [currentPage, setCurrentPage] = useState("home");

  // toast message state
  const [toast, setToast] = useState("");

  // fetch products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data); 
        setLoading(false);
      });
  }, []);

  // show toast helper
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 5000);
  };

  // add to cart
  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
    showToast(`${product.title} added to cart!`);
  };

  // update cart quantity
  const updateQuantity = (id, quantity) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  // remove from cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast(`Item removed from cart`);
  };

  // add/remove from wishlist
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist) {
        showToast(`${product.title} removed from wishlist`);
        return prev.filter((item) => item.id !== product.id);
      } else {
        showToast(`${product.title} added to wishlist`);
        return [...prev, product];
      }
    });
  };

  return (
    <>
      <Header
        wishlist={wishlist}
        cart={cart}
        setCurrentPage={setCurrentPage}
        products={products}
        setFilteredProducts={setFilteredProducts}
      />

      {currentPage === "home" && (
        <HomePage
          products={filteredProducts}
          loading={loading}
          addToCart={addToCart}
          addToWishlist={toggleWishlist}
          wishlist={wishlist}
        />
      )}

      {currentPage === "cart" && (
        <CartPage
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === "wishlist" && (
        <WishlistPage
          wishlist={wishlist}
          addToCart={addToCart}
          removeFromWishlist={toggleWishlist}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === "checkout" && (
        <CheckoutPage
          cart={cart}
          setCurrentPage={setCurrentPage}
          showToast={showToast}
        />
      )}

      {/* Toast notification */}
      {toast && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-black text-white px-6 py-3 rounded shadow-lg animate-slide-in z-50">
          {toast}
        </div>
      )}
    </>
  );
}
