
import Footer from "@/components/footer";
import Header from "@/components/header";
import AboutSection from "@/components/sections/about";
import Dentists from "@/components/sections/dentists";

// We are defining and accepting the props but not using them.
// This is the correct way to handle this in Next.js to avoid the "params are being enumerated" error.
type AboutPageProps = {
  params: Record<string, string>;
  searchParams: Record<string, string | string[] | undefined>;
};
export default function AboutPage(props: AboutPageProps) {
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
