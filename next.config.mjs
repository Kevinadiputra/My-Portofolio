/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        agentUpgrade: "security",
    },
    images: {
        formats: ["image/avif", "image/webp"],
        remotePatterns: [
            {
                protocol: "https",
                hostname: "zsospbyifwrvqeknxlhs.supabase.co",
                pathname: "/storage/v1/object/public/**",
            },
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
        ],
    },
};

export default nextConfig;
