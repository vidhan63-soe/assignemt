// client/app/page.tsx
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import TopDoctors from './components/TopDoctors'; // <--- IMPORT THE NEW COMPONENT

const popularSearches = ["Dermatologist", "Pediatrician", "Gynecologist/Obstetrician", "Hospital"];

export default function HomePage() {
    const [location, setLocation] = useState('');
    const [query, setQuery] = useState('');
    const [locations, setLocations] = useState<string[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const fetchLocations = async () => {
            const response = await fetch('http://localhost:5000/api/locations');
            const data = await response.json();
            setLocations(data);
        };
        fetchLocations();
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.toLowerCase().includes('hospital')) {
            router.push(`/hospitals?location=${location}`);
        } else {
            router.push(`/doctor?location=${location}&specialization=${query}`);
        }
    };

    const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLocation(e.target.value);
        setShowSuggestions(true);
    };

    const selectLocation = (selectedLocation: string) => {
        setLocation(selectedLocation);
        setShowSuggestions(false);
    };

    const filteredLocations = locations.filter(loc =>
        loc.toLowerCase().includes(location.toLowerCase())
    );

    return (
        <div className="bg-gray-100 min-h-screen">
            <Header />
            <main className="bg-[#1a2a6c] text-white">
                <div className="max-w-4xl mx-auto text-center py-20 px-4">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">Your home for health</h1>
                    <p className="text-2xl mb-8">Find and Book</p>

                    <form onSubmit={handleSearch} className="bg-white rounded-lg flex flex-col md:flex-row items-center p-2 shadow-lg relative">
                        <div className="relative flex items-center w-full md:w-1/3 p-2 border-b md:border-b-0 md:border-r border-gray-200">
                            <MapPin className="text-gray-400 mr-2" />
                            <input
                                type="text"
                                placeholder="Location"
                                value={location}
                                onChange={handleLocationChange}
                                onFocus={() => setShowSuggestions(true)}
                                className="w-full text-gray-800 focus:outline-none"
                            />
                            {showSuggestions && location && (
                                <ul className="absolute top-full left-0 w-full bg-white border mt-1 rounded-lg shadow-lg z-10 text-left">
                                    {filteredLocations.map(loc => (
                                        <li key={loc} onClick={() => selectLocation(loc)} className="p-2 text-gray-800 hover:bg-gray-100 cursor-pointer">
                                            {loc}
                                        </li>

                                    ))}
                                </ul>
                            )}
                        </div>
                        <div className="flex items-center w-full md:w-2/3 p-2">
                            <Search className="text-gray-400 mr-2" />
                            <input
                                type="text"
                                placeholder="Search doctors, clinics, hospitals, etc."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                className="w-full text-gray-800 focus:outline-none"
                            />
                            <button type="submit" className="hidden">Search</button>
                        </div>
                    </form>

                    <div className="mt-6 flex flex-wrap justify-center items-center gap-4">
                        <span className="font-semibold">Popular searches:</span>
                        {popularSearches.map(term => (
                            <button
                                key={term}
                                onClick={() => setQuery(term)}
                                className="border border-gray-400 rounded-full px-4 py-1 hover:bg-white hover:text-[#1a2a6c] transition-colors"
                            >
                                {term}
                            </button>
                        ))}
                    </div>
                </div>
            </main>
            
            {/* V-- ADD THE NEW COMPONENT HERE --V */}
            <TopDoctors />
            {/* A-- ADD THE NEW COMPONENT HERE --A */}

            <Footer />
        </div>
    );
}