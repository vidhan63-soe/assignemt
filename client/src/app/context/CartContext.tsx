// client/app/context/CartContext.tsx
"use client";

import { createContext, useState, useContext, ReactNode } from 'react';

// Define the shape of a medicine item in the cart
interface Medicine {
    id: number;
    name: string;
    price: number;
    quantity: number;
    image?: string;
}

// Define the shape of the context value
interface CartContextType {
    cart: Medicine[];
    addToCart: (item: Omit<Medicine, 'quantity'>) => void;
    removeFromCart: (id: number) => void;
    increaseQuantity: (id: number) => void;
    decreaseQuantity: (id: number) => void;
    getItemQuantity: (id: number) => number;
    clearCart: () => void;
    cartCount: number;
    totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<Medicine[]>([]);

    const addToCart = (item: Omit<Medicine, 'quantity'>) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
            if (existingItem) {
                // If item exists, just increase its quantity
                return prevCart.map(cartItem =>
                    cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
                );
            }
            // If new, add it to the cart with quantity 1
            return [...prevCart, { ...item, quantity: 1 }];
        });
    };

    const increaseQuantity = (id: number) => {
        setCart(prevCart => prevCart.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
    };

    const decreaseQuantity = (id: number) => {
        setCart(prevCart => {
            return prevCart.map(item => {
                if (item.id === id) {
                    return { ...item, quantity: item.quantity - 1 };
                }
                return item;
            }).filter(item => item.quantity > 0); // Remove item if quantity becomes 0
        });
    };
    
    const getItemQuantity = (id: number) => {
        return cart.find(item => item.id === id)?.quantity || 0;
    }

    const removeFromCart = (id: number) => {
        setCart(prevCart => prevCart.filter(item => item.id !== id));
    };
    
    const clearCart = () => {
        setCart([]);
    }

    // Calculate total items and price
    const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
    const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, getItemQuantity, clearCart, cartCount, totalPrice }}>
            {children}
        </CartContext.Provider>
    );
}

// Custom hook to use the cart context
export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
