import Image from 'next/image';
import { GALLERY, MEMBERS } from '@/lib/site';

// Photos are placed in turn: large off the left edge, small on the right,
// small on the left, large off the right edge. Then the pattern repeats.
const PLACES = [
  { cell: 'col-[1/15] md:col-[1/9]', frame: 'aspect-[3/2]', caption: 'pl-5 sm:pl-8 lg:pl-[max(3rem,calc((100vw-1504px)/2))]', sizes: '(max-width: 768px) 100vw, 60vw' },
  { cell: 'col-[5/14] mt-14 md:col-[10/14] md:mt-28 lg:mt-44', frame: 'aspect-[3/4]', sizes: '(max-width: 768px) 70vw, 32vw' },
  { cell: 'col-[2/11] mt-14 md:col-[3/7] md:-mt-6 lg:-mt-16', frame: 'aspect-[3/4]', sizes: '(max-width: 768px) 70vw, 32vw' },
  { cell: 'col-[1/15] mt-14 md:col-[8/15] md:mt-24 lg:mt-40', frame: 'aspect-video', caption: 'pl-5 sm:pl-8 md:pl-0', sizes: '(max-width: 768px) 100vw, 52vw' },
];

export default function GallerySection() {
  if (GALLERY.length === 0) return null;

  return (
    <section id="gallery" className="pb-16 lg:pb-20">
      <div className="grid-page items-start">
        <h2 className="section-title col-[2/14] mb-10 lg:mb-16">Life in the chapter</h2>
        {GALLERY.map((photo, i) => {
          const place = PLACES[i % PLACES.length];
          return (
            <figure key={photo.image} className={place.cell}>
              <div className={`relative overflow-hidden ${place.frame}`}>
                <Image src={photo.image} alt={photo.alt} fill sizes={place.sizes} quality={90} className="settle object-cover" />
              </div>
              <figcaption className={`mt-3 text-slate-600 ${place.caption || ''}`}>{photo.caption}</figcaption>
            </figure>
          );
        })}
      </div>

      {MEMBERS.photos.length > 0 && (
        <figure className="mt-16 lg:mt-28">
          <div className="grid grid-cols-2 gap-1 md:grid-cols-4">
            {MEMBERS.photos.map((photo) => (
              <div key={photo.image} className="relative aspect-[4/5] overflow-hidden">
                <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 768px) 50vw, 25vw" quality={90} className="settle object-cover" />
              </div>
            ))}
          </div>
          <figcaption className="container-page mt-3 text-slate-600">{MEMBERS.caption}</figcaption>
        </figure>
      )}
    </section>
  );
}
