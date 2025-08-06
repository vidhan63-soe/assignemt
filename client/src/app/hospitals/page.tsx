// client/app/hospitals/page.tsx
"use client";

import { useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

interface Hospital {
    id: number;
    name: string;
    location: string;
    image: string;
}

function HospitalListing() {
    const searchParams = useSearchParams();
    const location = searchParams.get('location') || '';
    const [hospitals, setHospitals] = useState<Hospital[]>([]);

    useEffect(() => {
        const fetchHospitals = async () => {
            const response = await fetch(`http://localhost:5000/api/hospitals?location=${location}`);
            const data = await response.json();
            setHospitals(data);
        };
        if (location) {
            fetchHospitals();
        }
    }, [location]);

    return (
        <div className="bg-gray-100 min-h-screen pb-20">
            <Header />
            <div className="max-w-6xl mx-auto py-8 px-4">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Hospitals in {location}</h1>
                <p className="text-gray-600 mb-8">{hospitals.length} results found</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {hospitals.map(hospital => (
                        <div key={hospital.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                            <img src={hospital.image} alt={hospital.name} className="w-full h-56 object-cover" />
                            <div className="p-4">
                                <h2 className="text-xl font-bold text-gray-900">{hospital.name}</h2>
                                <p className="text-gray-600 mt-1">{hospital.location}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default function HospitalsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <HospitalListing />
        </Suspense>
    );
}
