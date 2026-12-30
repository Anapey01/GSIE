import { EVENTS, NEWS, PATRONS } from './site';

// News, events and patrons are written in the chapter portal and read from its database.
// Without a database, or if it cannot be reached, the copies in lib/site.js are shown.
const URL = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_PUBLISHABLE_KEY;

async function read(query) {
  if (!URL || !KEY) return null;
  try {
    const response = await fetch(`${URL}/rest/v1/${query}`, {
      headers: { apikey: KEY },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`Could not read ${query.split('?')[0]} from the portal:`, error.message);
    return null;
  }
}

const show = (iso, options) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', ...options });
const fullDate = (iso) => show(iso, { day: 'numeric', month: 'long', year: 'numeric' });

function dateRange(start, end) {
  if (!end || end === start) return fullDate(start);
  if (start.slice(0, 7) === end.slice(0, 7)) return `${show(start, { day: 'numeric' })}–${fullDate(end)}`;
  return `${fullDate(start)} – ${fullDate(end)}`;
}

const story = (row) => ({
  slug: row.slug,
  isoDate: row.starts_on,
  date: dateRange(row.starts_on, row.ends_on),
  title: row.title,
  summary: row.summary,
  body: row.body || '',
  image: row.image_url,
  alt: row.image_alt,
  url: row.link_url || '',
  photoCount: row.news_photos?.[0]?.count ?? row.news_photos?.length ?? 0,
});

const withCount = (item) => ({ ...item, photoCount: item.photos.length });

// The newest stories first. The homepage shows a few; the news page shows them all.
export async function getNews(limit = 6) {
  const rows = await read(
    `news?select=slug,title,summary,starts_on,ends_on,image_url,image_alt,link_url,news_photos(count)&published=eq.true&order=starts_on.desc,created_at.desc&limit=${limit}`
  );
  if (!rows) return NEWS.slice(0, limit).map(withCount);
  return rows.map(story);
}

// One story with its photos, or null if there is no published story with this address.
export async function getStory(slug) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 120) return null;
  const rows = await read(
    `news?select=slug,title,summary,body,starts_on,ends_on,image_url,image_alt,link_url,news_photos(url,width,height,bytes,downloadable)&news_photos.order=created_at&slug=eq.${slug}&published=eq.true&limit=1`
  );
  if (!rows) {
    const item = NEWS.find((n) => n.slug === slug);
    return item ? withCount(item) : null;
  }
  if (rows.length === 0) return null;
  return { ...story(rows[0]), photos: rows[0].news_photos };
}

export async function getEvents() {
  const yesterday = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  const rows = await read(`events?select=title,held_on,time_text,venue,link_url&published=eq.true&held_on=gte.${yesterday}&order=held_on&limit=20`);
  if (!rows) return EVENTS;
  return rows.map((row) => ({
    date: row.held_on,
    title: row.title,
    time: row.time_text || '',
    venue: row.venue || '',
    url: row.link_url || '',
  }));
}

export async function getPatrons() {
  const rows = await read('patrons?select=name,qualifications,about,image_url&published=eq.true&order=place,created_at&limit=12');
  if (!rows) return PATRONS;
  return rows.map(({ image_url, ...row }) => ({ ...row, image: image_url }));
}
