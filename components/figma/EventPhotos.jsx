import Image from 'next/image';

// Photos from one event, all the same height. On phones they are a row to swipe through;
// on larger screens they fill the page width side by side. `ratio` is width divided by height.
export default function EventPhotos({ label, photos }) {
  return (
    <div
      role="group"
      aria-label={label}
      tabIndex={0}
      className="no-scrollbar col-[1/15] mt-4 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overscroll-x-contain px-5 sm:scroll-px-8 sm:px-8 md:col-[2/14] md:mt-6 md:gap-6 md:overflow-visible md:px-0"
    >
      {photos.map((photo) => (
        <figure key={photo.image} style={{ '--ratio': photo.ratio }} className="w-[calc(min(14rem,57vw)*var(--ratio))] shrink-0 snap-start md:w-auto md:min-w-0 md:shrink md:grow-[var(--ratio)] md:basis-0">
          <div className="relative aspect-[var(--ratio)] overflow-hidden bg-slate-100">
            <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 768px) 300px, 45vw" quality={90} className="object-cover" />
          </div>
          <figcaption className="mt-3 text-slate-600">{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
