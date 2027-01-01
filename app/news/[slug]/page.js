import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getNews, getStory } from '@/lib/content';
import Header from '@/components/figma/Header';
import FooterSection from '@/components/figma/FooterSection';
import Album from '@/components/news/Album';
import StoryCard, { photoNote } from '@/components/news/StoryCard';
import StoryImage from '@/components/news/StoryImage';
import { isCloudinary } from '@/lib/photos';
import { JsonLd, SITE_URL, absolute, breadcrumbs, openGraph, organization, pageTitle, shareImage, shorten } from '@/lib/seo';

// Each story page is made once and served from Vercel's cache, then remade at most once a minute,
// so a crowd opening the same story does not reach the database. Newer stories are made on their first visit.
export const revalidate = 60;

export async function generateStaticParams() {
  const news = await getNews(50);
  return news.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) return { title: 'Story not found', robots: { index: false } };
  const path = `/news/${story.slug}`;
  const image = shareImage(story.image);
  const description = shorten(story.summary);
  return {
    title: pageTitle(story.title),
    description,
    alternates: { canonical: path },
    openGraph: openGraph({
      type: 'article',
      url: path,
      title: story.title,
      description,
      publishedTime: story.isoDate,
      section: 'News',
      images: image ? [{ url: image, alt: story.alt, ...(isCloudinary(story.image) && { width: 1200, height: 630 }) }] : undefined,
    }),
  };
}

export default async function StoryPage({ params }) {
  const { slug } = await params;
  const [story, recent] = await Promise.all([getStory(slug), getNews(4)]);
  if (!story) notFound();
  const paragraphs = story.body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const more = recent.filter((item) => item.slug !== story.slug).slice(0, 3);
  const portalUrl = process.env.PORTAL_URL;
  const path = `/news/${story.slug}`;
  const images = [story.image, ...story.photos.map((p) => p.url)].filter(Boolean).slice(0, 10).map(shareImage);

  return (
    <>
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'NewsArticle',
              '@id': `${absolute(path)}#article`,
              mainEntityOfPage: absolute(path),
              headline: story.title.slice(0, 110),
              description: story.summary,
              ...(paragraphs.length > 0 && { articleBody: paragraphs.join('\n\n') }),
              image: [...new Set(images)],
              ...(story.isoDate && { datePublished: story.isoDate, dateModified: story.isoDate }),
              inLanguage: 'en',
              author: { '@id': `${SITE_URL}/#organization` },
              publisher: { '@id': `${SITE_URL}/#organization` },
            },
            organization,
            breadcrumbs([['Home', '/'], ['News', '/news'], [story.title, path]]),
          ],
        }}
      />
      <Header portalUrl={portalUrl} />
      <main>
        <article className="pb-20 pt-8 lg:pb-32 lg:pt-14">
          <header className="grid-page">
            <nav aria-label="Breadcrumb" className="col-[2/14] text-slate-600">
              <Link href="/news" className="link font-medium">
                All news
              </Link>
            </nav>
            <p className="col-[2/14] mt-10 text-slate-600 lg:mt-14">
              <time dateTime={story.isoDate}>{story.date}</time>
              {photoNote(story.photos.length)}
            </p>
            <h1 className="headline col-[2/14] mt-4 text-[clamp(2rem,4.6vw,4.5rem)] leading-[1.04] tracking-[-0.03em] lg:col-[2/12]">{story.title}</h1>
            <p className="lead col-[2/14] mt-6 lg:col-[2/10] lg:mt-8">{story.summary}</p>
          </header>

          <div className="grid-page mt-10 lg:mt-16">
            <div className="col-[1/15] overflow-hidden bg-slate-100 lg:col-[2/14]">
              <StoryImage
                src={story.image}
                alt={story.alt}
                width={1860}
                height={1240}
                sizes="(max-width: 1024px) 100vw, 90vw"
                priority
                className="settle aspect-[3/2] w-full object-cover lg:aspect-[16/8]"
              />
            </div>
          </div>

          {(paragraphs.length > 0 || story.url) && (
            <div className="grid-page mt-12 lg:mt-20">
              <div className="col-[2/14] max-w-[42rem] space-y-6 text-lg leading-[1.75] text-slate-700 md:col-[3/13] lg:col-[4/11]">
                {paragraphs.map((text, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {text}
                  </p>
                ))}
                {story.url && (
                  <p>
                    <a href={story.url} target="_blank" rel="noreferrer" className="link">
                      Read more about this
                    </a>
                  </p>
                )}
              </div>
            </div>
          )}

          {story.photos.length > 0 && (
            <div className="grid-page mt-20 lg:mt-32">
              <div className="col-[2/14]">
                <Album photos={story.photos} slug={story.slug} title={story.title} />
              </div>
            </div>
          )}
        </article>

        {more.length > 0 && (
          <section aria-labelledby="more-news" className="border-t border-slate-200 py-20 lg:py-28">
            <div className="grid-page">
              <div className="col-[2/14] flex items-baseline justify-between gap-6">
                <h2 id="more-news" className="headline text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] tracking-[-0.025em]">
                  More news
                </h2>
                <Link href="/news" className="link shrink-0">
                  All news
                </Link>
              </div>
              <ul className="col-[2/14] mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
                {more.map((item) => (
                  <li key={item.slug}>
                    <StoryCard story={item} headingLevel="h3" />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <FooterSection portalUrl={portalUrl} />
    </>
  );
}
