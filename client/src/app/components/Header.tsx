"use client";

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Header() {
    const { cartCount } = useCart();
    const { user, logout, isAuthenticated } = useAuth();

    return (
        <header className="bg-white shadow-sm sticky top-0 z-20">
            <div className="p-4 max-w-7xl mx-auto flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold text-blue-600">.practo</Link>
                <nav className="hidden md:flex items-center space-x-8 text-gray-700">
                    <Link href="/doctor" className="hover:text-blue-600">Find Doctors</Link>
                    <Link href="/medicines" className="hover:text-blue-600">Order Medicines</Link>
                </nav>
                <div className="flex items-center space-x-4">
                    <Link href="/checkout" className="relative flex items-center hover:text-blue-600">
                        <ShoppingCart />
                        {cartCount > 0 && (
                             <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>
                        )}
                    </Link>
                    {isAuthenticated ? (
                        <>
                            <span className="font-semibold">Hi, {user?.name}</span>
                            <button onClick={logout} className="border border-gray-300 rounded-md px-4 py-2 text-sm hover:bg-gray-100">Logout</button>
                        </>
                    ) : (
                        <Link href="/login" className="border border-gray-300 rounded-md px-4 py-2 text-sm hover:bg-gray-100">
                            Login / Signup
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}
