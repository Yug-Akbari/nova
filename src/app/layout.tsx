import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { ToastProvider } from '@/contexts/ToastContext';
import SupportWidget from '@/components/support/SupportWidget';
import './globals.css';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    variable: '--font-space-grotesk',
});


export const metadata: Metadata = {
    title: 'Nova Nodes - Deploy High-Performance Servers in Seconds',
    description: 'Deploy Minecraft servers, web hosting, and Discord bots in 60 seconds. Enterprise-grade infrastructure with 99.99% uptime. Trusted by 50,000+ developers worldwide.',
    keywords: 'minecraft hosting, game server hosting, web hosting, discord bot hosting, dedicated servers, VPS hosting',
    authors: [{ name: 'Nova Nodes Team' }],
    openGraph: {
        title: 'Nova Nodes - Enterprise Game & Web Hosting',
        description: 'Deploy high-performance servers in seconds. Minecraft, Web & Bot hosting with 99.99% uptime guarantee.',
        type: 'website',
        url: 'https://novanodes.com',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Nova Nodes - Enterprise Game & Web Hosting',
        description: 'Deploy high-performance servers in seconds. Minecraft, Web & Bot hosting with 99.99% uptime guarantee.',
    },
    viewport: 'width=device-width, initial-scale=1',
    robots: 'index, follow',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link
                    rel="stylesheet"
                    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
                />
                <link
                    rel="icon"
                    type="image/svg+xml"
                    href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🤖</text></svg>"
                />
                <script src="https://sdk.cashfree.com/js/v3/cashfree.js" async></script>
            </head>
            <body 
                className="font-sans bg-dark-950 text-white antialiased overflow-x-hidden"
                suppressHydrationWarning={true}
            >
                <ToastProvider>
                    {children}
                    <SupportWidget />
                </ToastProvider>
            </body>
        </html>
    );
}