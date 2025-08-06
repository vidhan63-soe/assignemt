// client/app/components/Footer.tsx
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
    { name: "Consult with a doctor", href: "/consult" },
    { name: "Order Medicines", href: "/medicines" },
    { name: "View medical records", href: "/records" },
    { name: "Book test", href: "/book-test" },
    { name: "Read articles", href: "/articles" },
];

export default function Footer() {
    const pathname = usePathname();

    return (
        <footer className="fixed bottom-0 left-0 right-0 bg-[#0f1b4d] shadow-lg text-white">
            <div className="max-w-7xl mx-auto flex justify-around p-4 text-xs md:text-sm">
                {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                        <Link key={link.name} href={link.href}
                           className={`${isActive ? 'text-blue-400 font-bold' : ''} hover:text-blue-300 transition-colors`}>
                           {link.name}
                        </Link>
                    );
                })}
            </div>
        </footer>
    );
}
