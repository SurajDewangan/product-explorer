import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "product-explorer-cart";

const readCart = ()=> {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(stored)
      ? stored.filter((item) => item?.product?.id && Number.isInteger(item.quantity) && item.quantity > 0)
      : [];
  } catch (error) {
    console.error("Could not restore the saved cart.", error);
    return [];
  }
};

export const CartProvider = ({ children })=> {
  const [items, setItems] = useState(readCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Could not save the cart on this device.", error);
    }
  }, [items]);

  const addToCart = function (product) {
    setItems(function (currentItems) {
      const existing = currentItems.find((item) => item.product.id === product.id);

      if (existing) {
        return currentItems.map(function (item) {
          if (item.product.id !== product.id) {
            return item;
          }

          return {
            ...item,
            product,
            quantity: Math.min(item.quantity + 1, product.stock ?? Infinity),
          };
        });
      }

      return [...currentItems, { product, quantity: 1 }];
    });
  };

  const updateQuantity = function (productId, quantity) {
    setItems(function (currentItems) {
      if (quantity <= 0) {
        return currentItems.filter(function (item) {
          return item.product.id !== productId;
        });
      }

      return currentItems.map(function (item) {
        if (item.product.id !== productId) {
          return item;
        }

        return {
          ...item,
          quantity: Math.min(quantity, item.product.stock ?? Infinity),
        };
      });
    });
  };

  const removeFromCart = function (productId) {
    setItems(function (currentItems) {
      return currentItems.filter(function (item) {
        return item.product.id !== productId;
      });
    });
  };

  const value = useMemo(
    function () {
      return {
        items,
        itemCount: items.reduce((total, item) => total + item.quantity, 0),
        subtotal: items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0,
        ),
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
      };
    },
    [items, isCartOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = function () {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider.");
  }
  return context;
};
