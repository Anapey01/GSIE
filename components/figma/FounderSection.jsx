import Image from 'next/image';
import { FOUNDER } from '@/lib/site';

export default function FounderSection() {
  return (
    <section id="founder" className="grid-page pb-20 text-center md:text-left lg:pb-32">
      <h2 className="reveal section-title col-[2/14] md:col-[8/14] md:row-start-1 lg:col-[7/14]">Our founder</h2>
      <div className="col-[4/12] mt-8 overflow-hidden md:col-[2/7] md:row-span-2 md:row-start-1 md:mt-0 lg:col-[2/6]">
        <Image
          src={FOUNDER.image}
          alt={`Portrait of ${FOUNDER.name}`}
          width={982}
          height={1280}
          sizes="(max-width: 768px) 55vw, 40vw"
          quality={90}
          className="settle aspect-[4/5] w-full object-cover object-top"
        />
      </div>
      <div className="reveal col-[2/14] mt-7 md:col-[8/14] md:mt-0 md:self-end md:border-t md:border-slate-300 md:pt-6 lg:col-[7/14]">
        <h3 className="headline text-[1.375rem] leading-tight tracking-[-0.02em] lg:text-[2rem]">{FOUNDER.name}</h3>
        <p className="mt-2 text-lg text-slate-600">{FOUNDER.about}</p>
      </div>
    </section>
  );
}
