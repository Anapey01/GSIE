import Image from 'next/image';
import { INAUGURATION } from '@/lib/site';

// The photos read in a Z: the speaker at the lectern first, then the group photo set off to one side,
// then the students taking notes, pulled back toward the middle so it overlaps the ground below the group.
export default function InaugurationSection() {
  const { title, about, group, photos } = INAUGURATION;
  const [lectern, notes] = photos;
  return (
    <section id="inauguration" className="grid-page overflow-x-clip pb-20 lg:pb-32">
      <div className="reveal col-[2/14] md:col-[2/8] md:row-start-1 lg:col-[2/7] md:pr-8 lg:pr-16">
        <h2 className="section-title">{title}</h2>
        <p className="mt-4 text-lg text-slate-600 md:mt-5">{about}</p>
      </div>

      <figure className="relative z-10 col-[2/11] mt-8 md:col-[9/14] md:row-[1/3] md:mt-0 lg:col-[8/13]">
        <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
          <Image src={lectern.image} alt={lectern.alt} fill sizes="(max-width: 768px) 70vw, 35vw" className="settle object-cover" />
        </div>
        <figcaption className="mt-2 text-slate-600">{lectern.caption}</figcaption>
      </figure>

      <div className="relative col-[4/15] mt-10 aspect-[3/2] overflow-hidden bg-slate-100 md:col-[1/9] md:row-start-2 md:mr-6 md:mt-10 lg:col-[1/8] lg:mr-10 lg:mt-14">
        <Image src={group.image} alt={group.alt} fill sizes="(max-width: 768px) 85vw, 60vw" className="settle object-cover" />
      </div>

      <figure className="drift-slow relative z-10 col-[1/12] -mt-6 md:col-[6/12] md:row-start-3 md:-mt-20 lg:-mt-28">
        <div className="relative aspect-[3/2] overflow-hidden border-[6px] border-l-0 border-white bg-slate-100 md:border-[10px]">
          <Image src={notes.image} alt={notes.alt} fill sizes="(max-width: 768px) 80vw, 45vw" className="object-cover" />
        </div>
        <figcaption className="ml-5 mt-2 text-slate-600 md:ml-[10px]">{notes.caption}</figcaption>
      </figure>
    </section>
  );
}
