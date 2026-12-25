import Image from 'next/image';
import { getPatrons } from '@/lib/content';

// Portraits sit side by side, two to a row, with the heading beside them on larger screens.
export default async function PatronSection() {
  const patrons = await getPatrons();
  if (patrons.length === 0) return null;
  return (
    <section id="patron" className="grid-page pb-20 lg:pb-32">
      <h2 className="reveal section-title col-[2/14] md:col-[2/6]">{patrons.length > 1 ? 'Our patrons' : 'Our patron'}</h2>
      <ul className="col-[2/14] mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:col-[6/14] md:mt-0 md:gap-x-6 lg:col-[7/14]">
        {patrons.map((patron) => (
          <li key={patron.image + patron.name}>
            <div className="overflow-hidden bg-slate-100">
              <Image
                src={patron.image}
                alt={`Portrait of ${patron.name}`}
                width={1080}
                height={1350}
                sizes="(max-width: 768px) 45vw, 28vw"
                className="settle aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div className="reveal mt-5">
              <h3 className="headline break-words text-lg leading-tight tracking-[-0.02em] lg:text-2xl">{patron.name}</h3>
              {patron.qualifications && <p className="mt-1 font-medium text-slate-700">{patron.qualifications}</p>}
              <p className="mt-2 text-slate-600">{patron.about}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
