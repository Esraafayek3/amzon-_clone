import { useState, useEffect } from 'react';
import Header from './Header';
import HomePage from './HomePage';
import WishlistPage from './WishlistPage';
import CartPage from './CartPage';  
const AmazonClone = () => {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        console.log('Starting to fetch products...');
        const response = await fetch('https://fakestoreapi.com/products');
        console.log('Response status:', response.status);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Products loaded successfully:', data.length, 'items');
        console.log('First product:', data[0]);
        
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error('Error loading products:', err);
        console.log('Using fallback products...');
        
        // بيانات احتياطية
        const fallbackData = [
          {
            id: 1,
            title: "Fjallraven - Foldsack No. 1 Backpack",
            price: 109.95,
            description: "Your perfect pack for everyday use",
            category: "men's clothing",
            image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
            rating: { rate: 3.9, count: 120 }
          },
          {
            id: 2,
            title: "Mens Casual Premium Slim Fit T-Shirts",
            price: 22.3,
            description: "Slim-fitting style, contrast raglan long sleeve",
            category: "men's clothing",
            image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
            rating: { rate: 4.1, count: 259 }
          },
          {
            id: 3,
            title: "Mens Cotton Jacket",
            price: 55.99,
            description: "Great outerwear jackets for Spring/Autumn/Winter",
            category: "men's clothing",
            image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
            rating: { rate: 4.7, count: 500 }
          },
          {
            id: 4,
            title: "Mens Casual Slim Fit",
            price: 15.99,
            description: "The color could be slightly different",
            category: "men's clothing",
            image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg",
            rating: { rate: 2.1, count: 430 }
          },
          {
            id: 5,
            title: "John Hardy Women's Legends Naga Gold Bracelet",
            price: 695,
            description: "From our Legends Collection, the Naga was inspired",
            category: "jewelery",
            image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
            rating: { rate: 4.6, count: 400 }
          },
          {
            id: 6,
            title: "Solid Gold Petite Micropave",
            price: 168,
            description: "Satisfaction Guaranteed",
            category: "jewelery",
            image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_.jpg",
            rating: { rate: 3.9, count: 70 }
          },
          {
            id: 7,
            title: "White Gold Plated Princess",
            price: 9.99,
            description: "Classic Created Wedding Engagement Ring",
            category: "jewelery",
            image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg",
            rating: { rate: 3, count: 400 }
          },
          {
            id: 8,
            title: "Pierced Owl Rose Gold Plated Earrings",
            price: 10.99,
            description: "Rose Gold Plated Double Flared Tunnel",
            category: "jewelery",
            image: "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_.jpg",
            rating: { rate: 1.9, count: 100 }
          },
          {
            id: 9,
            title: "WD 2TB Elements Portable External Hard Drive",
            price: 64,
            description: "USB 3.0 and USB 2.0 Compatibility",
            category: "electronics",
            image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg",
            rating: { rate: 3.3, count: 203 }
          },
          {
            id: 10,
            title: "SanDisk SSD PLUS 1TB Internal SSD",
            price: 109,
            description: "Easy upgrade for faster boot up",
            category: "electronics",
            image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg",
            rating: { rate: 2.9, count: 470 }
          },
          {
            id: 11,
            title: "Silicon Power 256GB SSD",
            price: 109,
            description: "3D NAND flash are applied",
            category: "electronics",
            image: "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_.jpg",
            rating: { rate: 4.8, count: 319 }
          },
          {
            id: 12,
            title: "WD 4TB Gaming Drive for Playstation 4",
            price: 114,
            description: "Expand your PS4 gaming experience",
            category: "electronics",
            image: "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_.jpg",
            rating: { rate: 4.8, count: 400 }
          }
        ];
        
        setProducts(fallbackData);
        setLoading(false);
      }
    };
    
    loadProducts();
  }, []);

  const addToWishlist = (product) => {
    if (!wishlist.find(item => item.id === product.id)) {
      setWishlist([...wishlist, product]);
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlist(wishlist.filter(item => item.id !== productId));
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(cart.map(item =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header 
        wishlist={wishlist} 
        cart={cart} 
        setCurrentPage={setCurrentPage} 
      />
      
      {currentPage === 'home' && (
        <HomePage 
          products={products}
          loading={loading}
          addToCart={addToCart}
          addToWishlist={addToWishlist}
          wishlist={wishlist}
        />
      )}
      
      {currentPage === 'wishlist' && (
        <WishlistPage 
          wishlist={wishlist}
          addToCart={addToCart}
          removeFromWishlist={removeFromWishlist}
          setCurrentPage={setCurrentPage}
        />
      )}
      
      {currentPage === 'cart' && (
        <CartPage 
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          setCurrentPage={setCurrentPage}
        />
      )}
    </div>
  );
};

export default AmazonClone;