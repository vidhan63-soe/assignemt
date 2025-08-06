// client/app/components/TopDoctors.tsx
"use client";

import { useState, useEffect } from 'react';
import DoctorCard, { Doctor } from './DoctorCard';

const TopDoctors = () => {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTopDoctors = async () => {
            try {
                // Fetching the top 10 doctors from the backend
                const response = await fetch('http://localhost:5000/api/doctors?limit=10');
                if (!response.ok) {
                    throw new Error('Failed to fetch doctors');
                }
                const data = await response.json();
                setDoctors(data);
            } catch (error) {
                console.error("Error fetching doctors:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTopDoctors();
    }, []);

    if (loading) {
        return (
            <section className="py-12 bg-gray-100">
                <div className="max-w-7xl mx-auto px-4 text-center">
                     <h2 className="text-3xl font-bold text-gray-800 mb-8">Top Searched Doctors</h2>
                     <p>Loading doctors...</p>
                </div>
            </section>
        );
    }
    
    if (doctors.length === 0) {
        return null; // Don't show the section if no doctors were found
    }

    return (
        <section className="py-12 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Top Searched Doctors</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {doctors.map(doctor => (
                        <DoctorCard key={doctor.id} doctor={doctor} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TopDoctors;