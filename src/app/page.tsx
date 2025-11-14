import Header from '@/components/header';
import Footer from '@/components/footer';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import About from '@/components/sections/about';
import Dentists from '@/components/sections/dentists';
import Testimonials from '@/components/sections/testimonials';
import News from '@/components/sections/news';
import ContactCta from '@/components/sections/contact-cta';
import Faq from '@/components/sections/faq';


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <Dentists />
        <ContactCta />
        <Testimonials />
        <News />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
