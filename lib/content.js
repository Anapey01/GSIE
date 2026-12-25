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

export async function getNews() {
  const rows = await read('news?select=title,summary,starts_on,ends_on,image_url,image_alt,link_url&published=eq.true&order=starts_on.desc&limit=6');
  if (!rows) return NEWS;
  return rows.map((row) => ({
    date: dateRange(row.starts_on, row.ends_on),
    title: row.title,
    summary: row.summary,
    image: row.image_url,
    alt: row.image_alt,
    url: row.link_url || '',
  }));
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
