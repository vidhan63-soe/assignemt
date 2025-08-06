
// client/app/checkout/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
    const { cart, removeFromCart, clearCart, totalPrice } = useCart();
    const { user } = useAuth();
    const [address, setAddress] = useState('');
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const router = useRouter();

    useEffect(() => {
        if (user) {
            setName(user.name);
        }
    }, [user]);

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        const orderDetails = { orderItems: cart, total: totalPrice, address, name };
        const response = await fetch('http://localhost:5000/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderDetails)
        });
        const data = await response.json();
        setMessage(data.message);
        if(response.ok) {
            clearCart();
            setTimeout(() => router.push('/medicines'), 3000);
        }
    };

    return (
        <div className="bg-gray-100 min-h-screen pb-20">
            <Header />
            <div className="max-w-4xl mx-auto py-8 px-4">
                <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Checkout</h1>
                {cart.length === 0 && !message ? (
                    <p className="text-center text-gray-600">Your cart is empty.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Your Order</h2>
                            <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
                                {cart.map(item => (
                                    <div key={item.id} className="flex justify-between items-center">
                                        <div>
                                            <p className="font-bold">{item.name} (x{item.quantity})</p>
                                            <p className="text-sm text-gray-500">₹{(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">Remove</button>
                                    </div>
                                ))}
                                <div className="border-t pt-4 mt-4">
                                    <p className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>₹{totalPrice.toFixed(2)}</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Shipping Details</h2>
                            <form onSubmit={handlePlaceOrder} className="bg-white p-6 rounded-lg shadow-md space-y-4">
                                <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border rounded" required />
                                <textarea placeholder="Shipping Address" value={address} onChange={e => setAddress(e.target.value)} className="w-full p-2 border rounded" rows={4} required />
                                <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold" disabled={cart.length === 0}>Place Order</button>
                            </form>
                        </div>
                    </div>
                )}
                 {message && <p className="text-center text-green-600 font-bold text-xl mt-8">{message}</p>}
            </div>
            <Footer />
        </div>
    );
}
