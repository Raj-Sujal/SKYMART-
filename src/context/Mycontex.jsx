import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

export const Auth = createContext();

export const AuthProvider = ({ children }) => {
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("registeredUsers")) || [];
  });

  const [loggedInUser, setLoggedInUser] = useState(() => {
    return JSON.parse(localStorage.getItem("loggedInUser")) || null;
  });

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("skyMart_cart")) || [];
  });
  const [showCart, setShowCart] = useState(false);

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem("skyMart_cart", JSON.stringify(cart));
  }, [cart]);

  // Add to cart function
  const addToCart = (product, openDrawer = true) => {
    setCart((prevCart) => {
      const exist = prevCart.find((item) => item.id === product.id);
      if (exist) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });

    toast.success(`"${product.title.slice(0, 20)}..." added to cart!`, {
      position: "bottom-right",
      autoClose: 2000,
    });

    if (openDrawer) {
      setShowCart(true);
    }
  };

  // Buy Now function
  const buyNow = (product) => {
    addToCart(product, true);
  };

  // Increment item quantity
  const increment = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrement item quantity
  const decrement = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Delete single item from cart
  const deleteItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    toast.info("Item removed from cart", {
      position: "bottom-right",
      autoClose: 1500,
    });
  };

  // Clear all items in cart
  const clearCart = () => {
    setCart([]);
  };

  // Calculate total price
  const total = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );

  // Calculate total items count
  const totalItems = cart.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  return (
    <Auth.Provider
      value={{
        registeredUsers,
        setRegisteredUsers,
        loggedInUser,
        setLoggedInUser,
        increment,
        decrement,
        addToCart,
        buyNow,
        deleteItem,
        clearCart,
        products,
        setProducts,
        cart,
        setCart,
        showCart,
        setShowCart,
        total,
        totalItems,
      }}
    >
      {children}
    </Auth.Provider>
  );
};