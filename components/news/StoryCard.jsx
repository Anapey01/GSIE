import Link from 'next/link';
import StoryImage from './StoryImage';

export const photoNote = (count) => (count > 0 ? ` · ${count} ${count === 1 ? 'photo' : 'photos'}` : '');

// A story in a list: the whole card opens the story's page.
export default function StoryCard({ story, headingLevel: Heading = 'h2' }) {
  return (
    <article className="group relative">
      <div className="overflow-hidden bg-slate-100">
        <StoryImage
          src={story.image}
          alt={story.alt}
          width={1024}
          height={682}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
          className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-5 text-slate-600">
        <time dateTime={story.isoDate}>{story.date}</time>
        {photoNote(story.photoCount)}
      </p>
      <Heading className="headline mt-2 text-[1.375rem] leading-[1.2] tracking-[-0.02em] lg:text-2xl">
        <Link href={`/news/${story.slug}`} className="decoration-ghie-cyan decoration-2 underline-offset-[6px] after:absolute after:inset-0 group-hover:underline">
          {story.title}
        </Link>
      </Heading>
      <p className="mt-3 line-clamp-3 leading-relaxed text-slate-600">{story.summary}</p>
    </article>
  );
}
