// client/app/components/DoctorCard.tsx

import Image from 'next/image';

// Define the type for the doctor object
export interface Doctor {
    id: number;
    name: string;
    specialization: string;
    location: string;
    image: string;
}

interface DoctorCardProps {
    doctor: Doctor;
}

const DoctorCard = ({ doctor }: DoctorCardProps) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-4 text-center transition-transform transform hover:-translate-y-1">
            <Image
                src={doctor.image || 'https://placehold.co/100x100/E8F5E9/333?text=Doc'}
                alt={`Photo of ${doctor.name}`}
                width={100}
                height={100}
                className="rounded-full mx-auto mb-4"
            />
            <h3 className="text-lg font-bold text-gray-800">{doctor.name}</h3>
            <p className="text-blue-500">{doctor.specialization}</p>
            <p className="text-gray-600 text-sm">{doctor.location}</p>
        </div>
    );
};

export default DoctorCard;