import Link from 'next/link';
import { getNews } from '@/lib/content';
import StoryImage from '@/components/news/StoryImage';
import { photoNote } from '@/components/news/StoryCard';

export default async function NewsSection() {
  const news = await getNews(4);
  if (news.length === 0) return null;
  const [lead, ...others] = news;

  return (
    <section id="news" className="section">
      <article className="grid-page">
        <div className="col-[2/14] flex items-baseline justify-between gap-6 lg:col-[2/5] lg:flex-col lg:justify-start">
          <h2 className="section-title">News</h2>
          <Link href="/news" className="link shrink-0 lg:mt-6">
            All news
          </Link>
        </div>
        <div className="col-[1/15] mt-10 overflow-hidden lg:col-[5/15] lg:mt-0">
          <StoryImage
            src={lead.image}
            alt={lead.alt}
            width={1860}
            height={1240}
            sizes="(max-width: 1024px) 100vw, 75vw"
            className="settle aspect-[3/2] w-full object-cover object-[50%_75%] lg:aspect-video"
          />
        </div>
        <div className="reveal col-[2/14] mt-7 lg:col-[5/10] lg:mt-9">
          <p className="text-slate-600">
            {lead.date}
            {photoNote(lead.photoCount)}
          </p>
          <h3 className="headline mt-3 text-[clamp(1.75rem,2.7vw,2.75rem)] leading-[1.1] tracking-[-0.025em]">{lead.title}</h3>
        </div>
        <div className="reveal col-[2/14] mt-4 lg:col-[11/14] lg:mt-[4.25rem]">
          <p className="text-lg leading-relaxed text-slate-600">{lead.summary}</p>
          <ReadMore story={lead} />
        </div>
      </article>

      {others.map((story, i) => (
        <article key={story.title} className="grid-page mt-16 items-end lg:mt-28">
          <div className={`overflow-hidden lg:row-start-1 ${i % 2 ? 'col-[2/14] lg:col-[2/8]' : 'col-[1/15] lg:col-[8/15]'}`}>
            <StoryImage
              src={story.image}
              alt={story.alt}
              width={1024}
              height={682}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="settle aspect-[3/2] w-full object-cover"
            />
          </div>
          <div className={`reveal col-[2/14] mt-7 lg:row-start-1 lg:mt-0 ${i % 2 ? 'lg:col-[9/14]' : 'lg:col-[2/7]'}`}>
            <p className="text-slate-600">
              {story.date}
              {photoNote(story.photoCount)}
            </p>
            <h3 className="headline mt-3 text-[clamp(1.5rem,2.1vw,2.125rem)] leading-[1.15] tracking-[-0.02em]">{story.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">{story.summary}</p>
            <ReadMore story={story} />
          </div>
        </article>
      ))}
    </section>
  );
}

function ReadMore({ story }) {
  return (
    <Link href={`/news/${story.slug}`} aria-label={`Read the story: ${story.title}`} className="link mt-5 inline-block">
      {story.photoCount > 0 ? 'Read the story and see the photos' : 'Read the story'}
    </Link>
  );
}
