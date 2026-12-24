/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    qualities: [75, 90],
    // Photos uploaded in the members' portal
    remotePatterns: process.env.SUPABASE_URL
      ? [new URL('/storage/v1/object/public/news/**', process.env.SUPABASE_URL)]
      : [],
  },
};

export default nextConfig;
