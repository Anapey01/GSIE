import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative isolate flex h-[calc(100svh-76px)] max-h-[1100px] min-h-[600px] lg:min-h-[660px] flex-col justify-end overflow-hidden bg-ghie-navy text-white">
      <Image
        src="/images/chapter/annual-dinner-group.jpg"
        alt="Students and guests on the lawn at the GhIE Branch 1 Annual Dinner and Awards"
        fill
        sizes="(max-width: 768px) 400px, (max-aspect-ratio: 16/9) 178vh, 100vw"
        className="-z-20 object-cover object-[42%_0%]"
        priority
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(12,35,64,0.97)_0%,rgba(12,35,64,0.86)_42%,rgba(12,35,64,0)_74%)] lg:bg-[linear-gradient(to_top,rgba(12,35,64,0.96)_0%,rgba(12,35,64,0.8)_32%,rgba(12,35,64,0)_66%)]" />

      <div className="container-page pb-8 lg:pb-12">
        <h1 className="enter headline max-w-[15ch] text-[clamp(2.5rem,min(6.9vw,11svh),7.25rem)] leading-[0.98] tracking-[-0.035em]">
          The GhIE student chapter at USTED
        </h1>
        <div
          className="enter mt-6 flex flex-col gap-7 lg:mt-9 lg:flex-row lg:items-end lg:justify-between"
          style={{ '--delay': '140ms' }}
        >
          <p className="max-w-[36rem] text-lg leading-relaxed text-slate-200 lg:text-xl lg:leading-relaxed">
            We connect engineering students at the University of Skills Training and Entrepreneurial Development with
            the Ghana Institution of Engineering.
          </p>
          <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-5">
            <a href="#membership" className="btn-primary">
              Become a member
            </a>
            <a href="#executives" className="link -my-2 py-2">
              Meet the executives
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
