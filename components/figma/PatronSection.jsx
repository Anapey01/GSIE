import Image from 'next/image';
import { PATRON } from '@/lib/site';

// Mirrors the founder section, with the portrait on the right.
export default function PatronSection() {
  return (
    <section id="patron" className="grid-page pb-20 text-center md:text-left lg:pb-32">
      <h2 className="reveal section-title col-[2/14] md:col-[2/8] md:row-start-1 lg:col-[2/9]">Our patron</h2>
      <div className="col-[4/12] mt-8 overflow-hidden md:col-[9/14] md:row-span-2 md:row-start-1 md:mt-0 lg:col-[10/14]">
        <Image
          src={PATRON.image}
          alt={`Portrait of ${PATRON.name}`}
          width={800}
          height={1066}
          sizes="(max-width: 768px) 55vw, 40vw"
          quality={90}
          className="settle aspect-[4/5] w-full object-cover object-top"
        />
      </div>
      <div className="reveal col-[2/14] mt-7 md:col-[2/8] md:mt-0 md:self-end md:border-t md:border-slate-300 md:pt-6 lg:col-[2/9]">
        <h3 className="headline text-[1.375rem] leading-tight tracking-[-0.02em] lg:text-[2rem]">{PATRON.name}</h3>
        <p className="mt-2 text-lg text-slate-600">{PATRON.about}</p>
      </div>
    </section>
  );
}
