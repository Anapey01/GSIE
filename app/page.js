import { getEvents } from '@/lib/content';
import Preloader from '@/components/Preloader';
import Header from '@/components/figma/Header';
import HeroSection from '@/components/figma/HeroSection';
import AboutSection from '@/components/figma/AboutSection';
import FounderSection from '@/components/figma/FounderSection';
import InaugurationSection from '@/components/figma/InaugurationSection';
import PatronSection from '@/components/figma/PatronSection';
import ExecutivesSection from '@/components/figma/ExecutivesSection';
import NewsSection from '@/components/figma/NewsSection';
import GallerySection from '@/components/figma/GallerySection';
import EventsCalendarSection from '@/components/figma/EventsCalendarSection';
import MembershipCTA from '@/components/figma/MembershipCTA';
import FooterSection from '@/components/figma/FooterSection';
import { DESCRIPTION, JsonLd, NAME, SITE_URL, eventData, organization } from '@/lib/seo';

export default async function Home() {
  const events = await getEvents();
  const portalUrl = process.env.PORTAL_URL;
  return (
    <>
      <JsonLd
        data={{
          '@graph': [
            organization,
            { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: NAME, description: DESCRIPTION, inLanguage: 'en', publisher: { '@id': `${SITE_URL}/#organization` } },
            ...eventData(events),
          ],
        }}
      />
      <Preloader />
      <Header portalUrl={portalUrl} />
      <main>
        <HeroSection />
        <AboutSection />
        <FounderSection />
        <PatronSection />
        <InaugurationSection />
        <ExecutivesSection />
        <NewsSection />
        <GallerySection />
        <EventsCalendarSection events={events} />
        <MembershipCTA />
      </main>
      <FooterSection portalUrl={portalUrl} />
    </>
  );
}
