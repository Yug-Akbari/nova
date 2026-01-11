/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
        ],
    },
    env: {
        CUSTOM_KEY: process.env.CUSTOM_KEY,
    },
    async rewrites() {
        const backendUrl = process.env.BACKEND_URL || 'http://localhost:25589';
        console.log(`[Next.js] Using backend URL: ${backendUrl}`);

        return [
            {
                source: '/api/:path*',
                destination: `${backendUrl}/api/:path*`,
            },
        ];
    },
};

module.exports = nextConfig;