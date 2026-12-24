import { getEvents } from '@/lib/content';
import Preloader from '@/components/Preloader';
import Header from '@/components/figma/Header';
import HeroSection from '@/components/figma/HeroSection';
import AboutSection from '@/components/figma/AboutSection';
import ExecutivesSection from '@/components/figma/ExecutivesSection';
import NewsSection from '@/components/figma/NewsSection';
import GallerySection from '@/components/figma/GallerySection';
import EventsCalendarSection from '@/components/figma/EventsCalendarSection';
import MembershipCTA from '@/components/figma/MembershipCTA';
import FooterSection from '@/components/figma/FooterSection';

export default async function Home() {
  const events = await getEvents();
  return (
    <>
      <Preloader />
      <Header portalUrl={process.env.PORTAL_URL} />
      <main>
        <HeroSection />
        <AboutSection />
        <ExecutivesSection />
        <NewsSection />
        <GallerySection />
        <EventsCalendarSection events={events} />
        <MembershipCTA />
      </main>
      <FooterSection />
    </>
  );
}
