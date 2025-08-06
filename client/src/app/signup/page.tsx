
"use client";
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function SignupPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const response = await fetch('http://localhost:5000/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
        });
        const data = await response.json();
        if (response.ok) {
            login(data.user);
            router.push('/');
        } else {
            setError(data.message);
        }
    };

    return (
        <div className="bg-gray-100 min-h-screen pb-20">
            <Header />
            <div className="max-w-md mx-auto py-12 px-4">
                <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Sign Up</h1>
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
                    <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className="w-full p-3 border rounded" required />
                    <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 border rounded" required />
                    <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-3 border rounded" required />
                    <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold">Sign Up</button>
                    {error && <p className="text-red-500 text-center">{error}</p>}
                     <p className="text-center">Already have an account? <Link href="/login" className="text-blue-600">Login</Link></p>
                </form>
            </div>
            <Footer />
        </div>
    );
}
