import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import Providers from '@/providers/Providers';
import { Toaster } from 'sonner';
import { ReactNode } from 'react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Doctor Desk',
    description: 'Doctor Appointment website',
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <Providers>
                    <Header />
                    {children}
                    <Toaster position="top-center" />
                    <Footer />
                </Providers>
            </body>
        </html>
    );
}
