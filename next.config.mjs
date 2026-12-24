/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // 75 is used everywhere. 90 is only here for pages people opened before the change.
    qualities: [75, 90],
    // Nothing on the page needs a wider photo than this.
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 2048],
    // Keep each resized photo for 31 days. To replace a photo, give the new file a new name.
    minimumCacheTTL: 2678400,
    // Photos uploaded in the members' portal
    remotePatterns: process.env.SUPABASE_URL
      ? [new URL('/storage/v1/object/public/news/**', process.env.SUPABASE_URL)]
      : [],
  },
};

export default nextConfig;
