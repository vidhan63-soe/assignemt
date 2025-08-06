"use client";
import { useState } from 'react';
import Footer from '../components/Footer';

export default function BookTestPage() {
    const [patientName, setPatientName] = useState('');
    const [testName, setTestName] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch('http://localhost:5000/api/book-test', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ patientName, testName }),
        });
        const data = await response.json();
        setMessage(data.message);
    };

    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="max-w-2xl mx-auto py-12 px-4">
                <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Book a Lab Test</h1>
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
                    <input type="text" placeholder="Patient Name" value={patientName} onChange={e => setPatientName(e.target.value)} className="w-full p-2 border rounded-md" required/>
                    <input type="text" placeholder="Test Name (e.g., Complete Blood Count)" value={testName} onChange={e => setTestName(e.target.value)} className="w-full p-2 border rounded-md" required/>
                    <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 font-semibold">Book Now</button>
                    {message && <p className="text-green-600 text-center mt-4">{message}</p>}
                </form>
            </div>
            <Footer />
        </div>
    );
}