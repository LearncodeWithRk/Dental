import Header from '@/components/header';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
      </main>
    </div>
  );
}
