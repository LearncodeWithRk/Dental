import Footer from "@/components/footer";
import Header from "@/components/header";
import AboutSection from "@/components/sections/about";
import Dentists from "@/components/sections/dentists";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <div className="py-12 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-secondary">About Us</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">Learn more about our mission, our team, and our state-of-the-art dental practice.</p>
          </div>
        </div>
        <AboutSection />
        <Dentists />
      </main>
      <Footer />
    </>
  );
}
