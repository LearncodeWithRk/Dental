import Header from '@/components/header';
import Footer from '@/components/footer';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import Dentists from '@/components/sections/dentists';
import Booking from '@/components/sections/booking';
import Testimonials from '@/components/sections/testimonials';
import Faq from '@/components/sections/faq';
import ChatWidget from '@/components/chat-widget';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Dentists />
        <Testimonials />
        <Faq />
        <Booking />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
