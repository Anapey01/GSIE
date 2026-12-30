import Image from 'next/image';
import { isCloudinary, sized, srcSet } from '@/lib/photos';

// A story's cover. Photos on Cloudinary are resized by Cloudinary; the rest by Next.js.
export default function StoryImage({ src, alt, width, height, sizes, className, priority = false }) {
  if (isCloudinary(src)) {
    return (
      <img
        src={sized(src, 1200)}
        srcSet={srcSet(src, [640, 1080, 1600, 2048])}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={className}
      />
    );
  }
  return <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} className={className} />;
}
