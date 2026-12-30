// Addresses for story photos. Photos uploaded in the portal are on Cloudinary, which makes
// smaller copies on request; the photos that came with the website are resized by Next.js.

const CLOUDINARY = /^https:\/\/res\.cloudinary\.com\/[A-Za-z0-9_-]+\/image\/upload\//;
export const isCloudinary = (url) => typeof url === 'string' && CLOUDINARY.test(url);

// A copy at most `width` pixels wide, in the lightest format the browser can show.
// For our own photos `width` must be one of the sizes in next.config.mjs.
export function sized(url, width) {
  if (isCloudinary(url)) return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,c_limit,w_${width}/`);
  if (url.startsWith('/')) return `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=75`;
  return url;
}

export const srcSet = (url, widths) => widths.map((w) => `${sized(url, w)} ${w}w`).join(', ');

// The full photo, sent as a file to save rather than a page to show. `name` has no extension.
export function downloadUrl(url, name) {
  if (isCloudinary(url)) return url.replace('/image/upload/', `/image/upload/fl_attachment:${name}/`);
  return url;
}

export const megabytes = (bytes) => `${(bytes / 1048576).toFixed(bytes < 10485760 ? 1 : 0)} MB`;
