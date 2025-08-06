// client/app/medicines/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';

interface Medicine {
    id: number;
    name: string;
    price: number;
    description: string;
    image: string;
}

// This component now receives the full medicine object
const QuantityControl = ({ medicine }: { medicine: Medicine }) => {
    const { addToCart, increaseQuantity, decreaseQuantity, getItemQuantity } = useCart();
    const quantity = getItemQuantity(medicine.id);

    if (quantity === 0) {
        return (
            <button
                // Pass the full medicine object to addToCart
                onClick={() => addToCart(medicine)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 w-full"
            >
                Add to Cart
            </button>
        );
    }

    return (
        <div className="flex items-center justify-between w-full bg-blue-600 text-white rounded-lg">
            <button onClick={() => decreaseQuantity(medicine.id)} className="px-4 py-2 font-bold text-lg">-</button>
            <span>{quantity}</span>
            <button onClick={() => increaseQuantity(medicine.id)} className="px-4 py-2 font-bold text-lg">+</button>
        </div>
    );
};

export default function MedicinesPage() {
    const [medicines, setMedicines] = useState<Medicine[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const { cartCount, totalPrice } = useCart();

    useEffect(() => {
        const fetchMedicines = async () => {
            const response = await fetch(`http://localhost:5000/api/medicines?search=${searchTerm}`);
            const data = await response.json();
            setMedicines(data);
        };
        fetchMedicines();
    }, [searchTerm]);

    return (
        <div className="bg-gray-100 min-h-screen pb-20">
            <Header />
            <div className="max-w-6xl mx-auto py-8 px-4">
                <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Order Medicines</h1>
                <div className="mb-8">
                    <input
                        type="text"
                        placeholder="Search for medicines..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {medicines.map(med => (
                        <div key={med.id} className="bg-white rounded-lg shadow-md flex flex-col overflow-hidden">
                            <img src={med.image} alt={med.name} className="w-full h-48 object-cover" onError={(e) => { e.currentTarget.src = 'https://placehold.co/300x300/cccccc/333?text=Image+Not+Found'; }} />
                            <div className="p-4 flex flex-col flex-grow">
                                <h2 className="text-lg font-bold text-gray-800">{med.name}</h2>
                                <p className="text-gray-500 text-sm mt-1 flex-grow">{med.description}</p>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-lg font-semibold">₹{med.price.toFixed(2)}</span>
                                </div>
                                <div className="mt-4">
                                     {/* Pass the full medicine object to the control component */}
                                     <QuantityControl medicine={med} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            {cartCount > 0 && (
                <div className="fixed bottom-24 md:bottom-10 right-10">
                    <Link href="/checkout" className="bg-green-600 text-white px-6 py-4 rounded-full shadow-lg flex items-center space-x-3 hover:bg-green-700 transition-colors">
                        <ShoppingCart />
                        <div>
                            <p className="font-bold">{cartCount} {cartCount > 1 ? 'items' : 'item'}</p>
                            <p className="text-sm">₹{totalPrice.toFixed(2)}</p>
                        </div>
                        <span>Go to Cart</span>
                    </Link>
                </div>
            )}

            <Footer />
        </div>
    );
}
