import Image from 'next/image';
import { FOUNDER } from '@/lib/site';

// The portrait sits in the middle of the page. The heading and the words under it stay left-aligned.
export default function FounderSection() {
  return (
    <section id="founder" className="grid-page pb-20 lg:pb-32">
      <h2 className="reveal section-title col-[2/14]">Our founder</h2>
      <div className="col-[3/13] mt-8 overflow-hidden sm:col-[4/12] md:col-[5/11] lg:col-[6/10] lg:mt-12">
        <Image
          src={FOUNDER.image}
          alt={`Portrait of ${FOUNDER.name}`}
          width={982}
          height={1280}
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 34vw"
          className="settle aspect-[4/5] w-full object-cover object-top"
        />
      </div>
      <div className="reveal col-[2/14] mt-7 sm:col-[4/12] md:col-[5/11] lg:col-[6/10]">
        <h3 className="headline text-[1.375rem] leading-tight tracking-[-0.02em] lg:text-[2rem]">{FOUNDER.name}</h3>
        <p className="mt-2 text-lg text-slate-600">{FOUNDER.about}</p>
      </div>
    </section>
  );
}
