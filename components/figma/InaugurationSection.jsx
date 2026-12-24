import Image from 'next/image';
import EventPhotos from './EventPhotos';
import { INAUGURATION } from '@/lib/site';

export default function InaugurationSection() {
  const { title, about, group, photos } = INAUGURATION;
  return (
    <section id="inauguration" className="grid-page pb-20 lg:pb-32">
      <div className="reveal col-[2/14] md:col-[2/7] md:self-end md:pr-8 lg:pr-12">
        <h2 className="section-title">{title}</h2>
        <p className="mt-4 text-lg md:mt-5 text-slate-600">{about}</p>
      </div>
      <div className="relative col-[1/15] mt-8 aspect-[4/3] overflow-hidden md:col-[7/15] md:mt-0 lg:aspect-[3/2]">
        <Image src={group.image} alt={group.alt} fill sizes="(max-width: 768px) 100vw, 66vw" quality={90} className="settle object-cover object-[50%_70%]" />
      </div>
      <EventPhotos label={`Photos: ${title}`} photos={photos} />
    </section>
  );
}
