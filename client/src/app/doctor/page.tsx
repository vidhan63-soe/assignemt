// client/app/doctor/page.tsx

"use client";

import { useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import { ChevronDown, CheckCircle } from 'lucide-react';

// Define the TypeScript interface for a Doctor object
interface Doctor {
    id: number;
    name: string;
    specialization: string;
    experience: number;
    location: string;
    clinic: string;
    consultationFees: number;
    availability: string;
    patientStories: number;
    satisfaction: number;
    image: string;
}

// This is the main component that will be rendered
function DoctorsListing() {
    const searchParams = useSearchParams();
    const location = searchParams.get('location') || '';
    const specialization = searchParams.get('specialization') || '';

    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctors = async () => {
            setLoading(true);
            try {
                // Fetch data from your backend API using the search params
                const response = await fetch(`http://localhost:5000/api/doctors?location=${location}&specialization=${specialization}`);
                const data = await response.json();
                setDoctors(data);
            } catch (error) {
                console.error("Failed to fetch doctors:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDoctors();
    }, [location, specialization]);

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-10">
                 <div className="p-4 max-w-7xl mx-auto flex justify-between items-center">
                    <div className="text-2xl font-bold text-blue-600">.practo</div>
                    <nav className="hidden md:flex items-center space-x-8 text-gray-700">
                        <a href="/" className="font-semibold text-blue-600">Find Doctors</a>
                        <a href="#" className="hover:text-blue-600">Video Consult</a>
                        <a href="#" className="hover:text-blue-600">Surgeries</a>
                    </nav>
                    <div className="hidden md:flex items-center space-x-4">
                         <a href="#" className="text-sm hover:text-blue-600">For Corporates</a>
                         <a href="#" className="text-sm hover:text-blue-600">For Providers</a>
                         <button className="border border-gray-300 rounded-md px-4 py-2 text-sm hover:bg-gray-100">Login / Signup</button>
                    </div>
                </div>
            </header>
            
            {/* Search Bar */}
            <div className="bg-white py-4">
                <div className="max-w-5xl mx-auto flex space-x-2 px-4">
                    <input type="text" defaultValue={location} className="w-1/2 p-2 border rounded-md" placeholder="Location" />
                    <input type="text" defaultValue={specialization} className="w-1/2 p-2 border rounded-md" placeholder="Search doctors, clinics..." />
                </div>
            </div>

            {/* Filters */}
            <div className="bg-blue-800 text-white py-2">
                <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between px-4 text-sm">
                    <div className="flex space-x-4">
                        <button className="flex items-center space-x-1"><span>Gender</span> <ChevronDown size={16} /></button>
                        <button className="flex items-center space-x-1"><span>Patient Stories</span> <ChevronDown size={16} /></button>
                        <button className="flex items-center space-x-1"><span>Experience</span> <ChevronDown size={16} /></button>
                        <button className="flex items-center space-x-1"><span>All Filters</span> <ChevronDown size={16} /></button>
                    </div>
                    <div className="flex items-center space-x-1">
                        <span>Sort By</span>
                        <button className="flex items-center space-x-1 font-semibold"><span>Relevance</span> <ChevronDown size={16} /></button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-5xl mx-auto py-8 px-4">
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold text-gray-800">{doctors.length} {specialization ? `${specialization}s` : 'Doctors'} available in {location || 'your area'}</h1>
                    <div className="flex items-center text-gray-600 mt-1">
                        <CheckCircle size={18} className="text-green-600 mr-2" />
                        <span>Book appointments with minimum wait-time & verified doctor details</span>
                    </div>
                </div>

                {loading ? (
                    <p>Loading doctors...</p>
                ) : (
                    <div className="space-y-6">
                        {doctors.map(doctor => (
                            <DoctorCard key={doctor.id} doctor={doctor} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

// A separate component for the Doctor Card
const DoctorCard = ({ doctor }: { doctor: Doctor }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col md:flex-row gap-6">
        <div className="flex-shrink-0 text-center">
            <img src={doctor.image} alt={doctor.name} className="w-24 h-24 rounded-full mx-auto" />
        </div>
        <div className="flex-grow">
            <h2 className="text-xl font-bold text-blue-600">{doctor.name}</h2>
            <p className="text-gray-600">{doctor.specialization}</p>
            <p className="text-gray-600">{doctor.experience} years experience overall</p>
            <p className="text-gray-800 font-semibold mt-1">{doctor.location} &middot; {doctor.clinic}</p>
            <p className="text-gray-600 mt-1">₹{doctor.consultationFees} Consultation fee at clinic</p>
            <div className="mt-2">
                <span className="bg-green-600 text-white text-sm font-semibold px-3 py-1 rounded">
                    {doctor.satisfaction}%
                </span>
                <span className="text-gray-600 underline ml-2 text-sm">{doctor.patientStories} Patient Stories</span>
            </div>
        </div>
        <div className="flex-shrink-0 flex flex-col justify-end items-center md:items-end space-y-2">
            <p className="text-green-600 font-semibold">{doctor.availability}</p>
            <button className="bg-blue-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-600 w-full md:w-auto">
                Book Clinic Visit
            </button>
            <button className="border border-gray-300 text-gray-700 font-bold py-2 px-6 rounded-lg hover:bg-gray-100 w-full md:w-auto">
                Contact Clinic
            </button>
        </div>
    </div>
);

// The final exported component must wrap the page in a <Suspense> fallback
// because useSearchParams() requires it.
export default function DoctorPage() {
    return (
        <Suspense fallback={<div className="flex justify-center items-center h-screen">Loading...</div>}>
            <DoctorsListing />
        </Suspense>
    )
}
