import { getNews } from '@/lib/content';
import { SITE_URL, shareImage } from '@/lib/seo';

// Rebuilt at most once an hour, so new stories from the portal are listed without a redeploy.
export const revalidate = 3600;

export default async function sitemap() {
  const news = await getNews(1000);
  const latest = news[0]?.isoDate ? new Date(news[0].isoDate) : new Date();
  return [
    { url: SITE_URL, lastModified: latest, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/news`, lastModified: latest, changeFrequency: 'weekly', priority: 0.8 },
    ...news.map((story) => ({
      url: `${SITE_URL}/news/${story.slug}`,
      lastModified: story.isoDate ? new Date(story.isoDate) : undefined,
      changeFrequency: 'monthly',
      priority: 0.7,
      images: story.image ? [shareImage(story.image)] : undefined,
    })),
  ];
}
