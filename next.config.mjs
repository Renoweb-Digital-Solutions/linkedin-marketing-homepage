/** @type {import('next').NextConfig} */
const nextConfig = {
    // output: 'export',
    // reactStrictMode: true,
    // swcMinify: true,
    // experimental: {
    //     serverActions: true,
    // },
    env: {
        NEXT_PUBLIC_CASHFREE_APP_ID: process.env.NEXT_PUBLIC_CASHFREE_APP_ID,
        NEXT_PUBLIC_CASHFREE_SECRET_KEY: process.env.NEXT_PUBLIC_CASHFREE_SECRET_KEY,
    },
};

export default nextConfig;
