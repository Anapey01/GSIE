import Image from 'next/image';
import { INAUGURATION } from '@/lib/site';

export default function InaugurationSection() {
  const { title, about, group, speech, audience } = INAUGURATION;
  return (
    <section id="inauguration" className="grid-page pb-20 lg:pb-32">
      <div className="reveal col-[2/14] md:col-[2/7] md:self-end md:pr-8 lg:pr-12">
        <h2 className="section-title">{title}</h2>
        <p className="mt-5 text-lg text-slate-600">{about}</p>
      </div>
      <div className="relative col-[1/15] mt-10 aspect-[4/3] overflow-hidden md:col-[7/15] md:mt-0 lg:aspect-[3/2]">
        <Image src={group.image} alt={group.alt} fill sizes="(max-width: 768px) 100vw, 66vw" quality={90} className="settle object-cover object-[50%_70%]" />
      </div>
      <div className="col-[2/14] mt-3 grid grid-cols-2 gap-3 md:mt-6 md:grid-cols-[1fr_2fr] md:gap-6">
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image src={speech.image} alt={speech.alt} fill sizes="(max-width: 768px) 50vw, 30vw" quality={90} className="settle object-cover" />
        </div>
        <div className="relative overflow-hidden">
          <Image src={audience.image} alt={audience.alt} fill sizes="(max-width: 768px) 80vw, 60vw" quality={90} className="settle object-cover" />
        </div>
      </div>
    </section>
  );
}
