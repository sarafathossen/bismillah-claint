import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartCount, setCartCount] = useState(0);
    const [cartItems, setCartItems] = useState([]); // ✅ প্রোডাক্ট ডেটা

    const addToCart = (product) => {
        setCartCount(prev => prev + 1);
        setCartItems([product]); // ✅ শুধু যে প্রোডাক্ট এড হচ্ছে সেটি যোগ হবে
    };

    return (
        <CartContext.Provider value={{ cartCount, cartItems, addToCart }}>
            {children}
        </CartContext.Provider>
    );
};
