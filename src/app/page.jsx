import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/layout/ScrollProgress';
import Hero from '@/components/home/Hero';
import Marquee from '@/components/home/Marquee';
import Destinations from '@/components/home/Destinations';
import Services from '@/components/home/Services';
import Stats from '@/components/home/Stats';
import Process from '@/components/home/Process';
import Reviews from '@/components/home/Reviews';
import CTA from '@/components/home/CTA';
import BookingForm from '@/components/home/BookingForm';

export default function HomePage() {
  return (
    <main>
      <ScrollProgress />
      <Header />
      <Hero />
      <Marquee />
      <Destinations />
      <Services />
      <Stats />
      <Process />
      <Reviews />
      <CTA />
      <BookingForm />
      <Footer />
    </main>
  );
}
