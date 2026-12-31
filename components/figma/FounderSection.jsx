import Image from 'next/image';
import { FOUNDER } from '@/lib/site';

// A modest portrait in the middle of the page. Her name and the words under it stay left-aligned with the photo.
export default function FounderSection() {
  return (
    <section id="founder" className="grid-page pb-20 lg:pb-32">
      <h2 className="reveal section-title col-[2/14]">Our founder</h2>
      <div className="col-[2/14] mt-8 lg:mt-12">
        <div className="mx-auto w-full max-w-[17rem] sm:max-w-[19rem] lg:max-w-[22rem]">
          <div className="overflow-hidden">
            <Image
              src={FOUNDER.image}
              alt={`Portrait of ${FOUNDER.name}`}
              width={982}
              height={1280}
              sizes="(max-width: 640px) 272px, (max-width: 1024px) 304px, 352px"
              className="settle aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <div className="reveal mt-6">
            <h3 className="headline text-[1.375rem] leading-tight tracking-[-0.02em] lg:text-[1.75rem]">{FOUNDER.name}</h3>
            <p className="mt-2 text-lg text-slate-600">{FOUNDER.about}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
