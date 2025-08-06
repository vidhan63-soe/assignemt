// client/app/records/page.jsx
"use client";

import { useState, useEffect } from 'react';
import Footer from '../components/Footer';

/**
 * @typedef {Object} Record
 * @property {number} id
 * @property {string} type
 * @property {string} date
 * @property {string} doctor
 */

export default function RecordsPage() {
    // Use standard JavaScript for state, without TypeScript types
    const [records, setRecords] = useState([]);

    useEffect(() => {
        // Fetch data from your backend API
        fetch('http://localhost:5000/api/records')
            .then(res => res.json())
            .then(data => setRecords(data));
    }, []);

    return (
        <div className="bg-gray-100 min-h-screen pb-20"> {/* Added padding-bottom to avoid footer overlap */}
            <div className="max-w-4xl mx-auto py-12 px-4">
                <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Your Medical Records</h1>
                <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
                    {records.length > 0 ? (
                        records.map(record => (
                            <div key={record.id} className="border-b pb-2">
                                <h2 className="font-bold">{record.type}</h2>
                                <p className="text-sm text-gray-500">Date: {record.date} | Doctor: {record.doctor}</p>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-gray-500">No medical records found.</p>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
}
