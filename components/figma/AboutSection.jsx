import Image from 'next/image';

const FACTS = [
  { term: 'Professional body', detail: 'Ghana Institution of Engineering, founded in 1968' },
  { term: 'University', detail: 'University of Skills Training and Entrepreneurial Development' },
  { term: 'Run by', detail: 'Nine elected student executives' },
];

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="grid-page">
        <h2 className="reveal section-title col-[2/14] lg:col-[2/12]">
          We bring engineering students into the profession early.
        </h2>

        <div className="col-[4/15] mt-14 overflow-hidden lg:col-[8/15] lg:row-start-2 lg:mt-20">
          <Image
            src="/images/chapter/president-speaking.jpg"
            alt="Chapter president Emmanuel Sarfo Kantanka speaking at a lectern"
            width={1600}
            height={2000}
            sizes="(max-width: 1024px) 90vw, 55vw"
            quality={90}
            className="settle aspect-[4/5] w-full object-cover lg:aspect-square lg:object-[50%_20%]"
          />
        </div>

        <div className="col-[2/14] mt-14 flex flex-col justify-between gap-14 lg:col-[2/7] lg:row-start-2 lg:mt-20">
          <div className="reveal">
            <p className="lead">
              The chapter links engineering students at USTED with GhIE, the professional body for engineers in
              Ghana. GhIE brings engineers and technicians together to build their skills and help shape national
              standards.
            </p>
            <a href="https://ghie.org.gh" target="_blank" rel="noopener noreferrer" className="link mt-8 inline-block">
              Visit the GhIE website
            </a>
          </div>

          <dl className="reveal">
            {FACTS.map((fact) => (
              <div key={fact.term} className="border-t border-slate-300 py-5 last:pb-0">
                <dt className="text-slate-600">{fact.term}</dt>
                <dd className="mt-1 text-lg font-medium">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
