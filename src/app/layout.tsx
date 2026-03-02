import type { Metadata } from 'next';
import { Geist_Mono } from 'next/font/google';
import './globals.css';

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin']
});

export const metadata: Metadata = {
    title: 'Jerlin Joy — Infrastructure Terminal',
    description:
        'Senior Backend Engineer portfolio. Distributed systems, scalable APIs, production reliability.',
    keywords: [
        'backend engineer',
        'distributed systems',
        'microservices',
        'API architecture',
        'infrastructure'
    ],
    authors: [{ name: 'Jerlin Joy' }]
};

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang='en' className='dark'>
            <body className={`${geistMono.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
