import Header from '@/components/header';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Services from '@/components/sections/services';
import Dentists from '@/components/sections/dentists';
import News from '@/components/sections/news';
import Faq from '@/components/sections/faq';


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Dentists />
        <News />
        <Faq />
      </main>
    </div>
  );
}
