// client/app/layout.tsx
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext'; // Ensure AuthProvider is imported

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Practo Clone',
  description: 'A clone of the Practo website',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* AuthProvider must wrap CartProvider and the rest of the app */}
        <AuthProvider>
            <CartProvider>
                {children}
            </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}