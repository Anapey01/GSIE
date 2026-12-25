import Image from 'next/image';
import { INAUGURATION } from '@/lib/site';

// A layered collage. The upright photo overlaps the empty ground at the foot of the group photo,
// and the wide one overlaps its lower corner, so nobody's face is covered.
export default function InaugurationSection() {
  const { title, about, group, photos } = INAUGURATION;
  const [upright, wide] = photos;
  return (
    <section id="inauguration" className="grid-page overflow-x-clip pb-20 lg:pb-32">
      <div className="reveal col-[2/14] md:col-[2/7] md:pb-12 md:pr-8 lg:pb-28 lg:pr-12">
        <h2 className="section-title">{title}</h2>
        <p className="mt-4 text-lg text-slate-600 md:mt-5">{about}</p>
      </div>
      <div className="relative col-[1/15] mt-8 aspect-[4/3] overflow-hidden md:col-[7/15] md:mt-0">
        <Image src={group.image} alt={group.alt} fill sizes="(max-width: 768px) 100vw, 66vw" className="settle object-cover" />
      </div>

      <figure className="drift relative z-10 col-[2/14] -mt-8 flex items-end gap-4 md:col-[4/8] md:-mt-10 md:block lg:-mt-24">
        <div className="relative aspect-[3/4] w-[48%] shrink-0 overflow-hidden border-[6px] border-white bg-slate-100 md:w-full md:border-[10px]">
          <Image src={upright.image} alt={upright.alt} fill sizes="(max-width: 768px) 48vw, 30vw" className="object-cover" />
        </div>
        <figcaption className="mb-20 text-slate-600 md:mb-0 md:ml-[10px] md:mt-2">{upright.caption}</figcaption>
      </figure>

      <figure className="drift-slow relative z-20 col-[4/15] -mt-14 md:col-[8/14] md:-ml-14 md:mt-14 lg:-ml-20 lg:mt-20">
        <div className="relative aspect-[3/2] overflow-hidden border-[6px] border-r-0 border-white bg-slate-100 md:border-[10px] md:border-r-0">
          <Image src={wide.image} alt={wide.alt} fill sizes="(max-width: 768px) 80vw, 50vw" className="object-cover" />
        </div>
        <figcaption className="ml-[6px] mt-2 text-slate-600 md:ml-[10px]">{wide.caption}</figcaption>
      </figure>
    </section>
  );
}
