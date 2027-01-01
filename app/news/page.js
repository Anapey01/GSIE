import Link from 'next/link';
import { getNews } from '@/lib/content';
import Header from '@/components/figma/Header';
import FooterSection from '@/components/figma/FooterSection';
import StoryCard, { photoNote } from '@/components/news/StoryCard';
import StoryImage from '@/components/news/StoryImage';
import { JsonLd, absolute, breadcrumbs, openGraph } from '@/lib/seo';

const DESCRIPTION =
  'News from the GhIE student chapter at USTED: talks, visits, conferences and events, with photo albums you can view and download.';

export const metadata = {
  title: 'News and photos',
  description: DESCRIPTION,
  alternates: { canonical: '/news' },
  openGraph: openGraph({ url: '/news', title: 'News from the GhIE student chapter at USTED', description: DESCRIPTION }),
};

export default async function NewsPage() {
  const news = await getNews(200);
  const [lead, ...others] = news;
  const portalUrl = process.env.PORTAL_URL;

  return (
    <>
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'CollectionPage',
              url: absolute('/news'),
              name: 'News from the GhIE student chapter at USTED',
              description: DESCRIPTION,
              mainEntity: {
                '@type': 'ItemList',
                itemListElement: news.map((story, i) => ({ '@type': 'ListItem', position: i + 1, url: absolute(`/news/${story.slug}`), name: story.title })),
              },
            },
            breadcrumbs([['Home', '/'], ['News', '/news']]),
          ],
        }}
      />
      <Header portalUrl={portalUrl} />
      <main className="pb-24 pt-12 lg:pb-36 lg:pt-20">
        <div className="grid-page">
          <h1 className="section-title col-[2/14]">News</h1>
          <p className="lead col-[2/14] mt-5 lg:col-[2/9] lg:mt-7">Talks, visits and events from the chapter, with the photos from each one.</p>
        </div>

        {!lead && (
          <div className="grid-page mt-14">
            <p className="col-[2/14] text-slate-600">There is no news yet.</p>
          </div>
        )}

        {lead && (
          <article className="group relative mt-12 lg:mt-20">
            <div className="grid-page">
              <div className="col-[1/15] overflow-hidden bg-slate-100 lg:col-[2/14]">
                <StoryImage
                  src={lead.image}
                  alt={lead.alt}
                  width={1860}
                  height={1046}
                  sizes="(max-width: 1024px) 100vw, 90vw"
                  priority
                  className="aspect-[3/2] w-full object-cover transition-transform duration-1000 ease-[var(--ease-soft)] group-hover:scale-[1.02] lg:aspect-[16/7]"
                />
              </div>
            </div>
            <div className="grid-page mt-7 lg:mt-10">
              <div className="col-[2/14] lg:col-[2/9]">
                <p className="text-slate-600">
                  Latest · <time dateTime={lead.isoDate}>{lead.date}</time>
                  {photoNote(lead.photoCount)}
                </p>
                <h2 className="headline mt-3 text-[clamp(1.75rem,3.2vw,3.25rem)] leading-[1.08] tracking-[-0.025em]">
                  <Link href={`/news/${lead.slug}`} className="decoration-ghie-cyan decoration-2 underline-offset-[8px] after:absolute after:inset-0 group-hover:underline">
                    {lead.title}
                  </Link>
                </h2>
              </div>
              <p className="col-[2/14] mt-4 text-lg leading-relaxed text-slate-600 lg:col-[10/14] lg:mt-9">{lead.summary}</p>
            </div>
          </article>
        )}

        {others.length > 0 && (
          <div className="grid-page mt-20 lg:mt-32">
            <h2 className="col-[2/14] border-t border-slate-200 pt-6 text-lg font-semibold">Earlier stories</h2>
            <ul className="col-[2/14] mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-y-20">
              {others.map((story) => (
                <li key={story.slug}>
                  <StoryCard story={story} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
      <FooterSection portalUrl={portalUrl} />
    </>
  );
}
