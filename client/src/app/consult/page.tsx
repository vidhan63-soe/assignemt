// client/app/consult/page.tsx
"use client";

import { useState } from 'react';
import Footer from '../components/Footer';

export default function ConsultPage() {
    const [formData, setFormData] = useState({ name: '', issue: '', doctorType: 'Dermatologist' });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/consultations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setMessage(data.message);
                setFormData({ name: '', issue: '', doctorType: 'Dermatologist' });
            } else {
                setError(data.message || 'An error occurred.');
            }
        } catch (err) {
            setError('Failed to connect to the server.');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="max-w-2xl mx-auto py-12 px-4">
                <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Request a Consultation</h1>
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md" required />
                    </div>
                    <div>
                        <label htmlFor="issue" className="block text-sm font-medium text-gray-700">Describe your issue</label>
                        <textarea name="issue" id="issue" value={formData.issue} onChange={handleChange} rows={4} className="mt-1 block w-full p-2 border border-gray-300 rounded-md" required></textarea>
                    </div>
                    <div>
                        <label htmlFor="doctorType" className="block text-sm font-medium text-gray-700">Preferred Doctor</label>
                        <select name="doctorType" id="doctorType" value={formData.doctorType} onChange={handleChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md">
                            <option>Dermatologist</option>
                            <option>Pediatrician</option>
                            <option>Gynecologist/Obstetrician</option>
                            <option>General Physician</option>
                        </select>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 font-semibold">Submit Request</button>
                    
                    {message && <p className="text-green-600 text-center mt-4">{message}</p>}
                    {error && <p className="text-red-600 text-center mt-4">{error}</p>}
                </form>
            </div>
            <Footer />
        </div>
    );
}
