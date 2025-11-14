
import Footer from "@/components/footer";
import Header from "@/components/header";
import Cta from "@/components/sections/cta";
import ServicesSection from "@/components/sections/services";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

// We are defining and accepting the props but not using them.
// This is the correct way to handle this in Next.js to avoid the "params are being enumerated" error.
type ServicesPageProps = {
  params: Record<string, string>;
  searchParams: Record<string, string | string[] | undefined>;
};
export default function ServicesPage(props: ServicesPageProps) {
  const headerImage = PlaceHolderImages.find(img => img.id === 'about-header');

  return (
    <>
      <Header />
      <main>
        <div className="relative py-12 md:py-24 bg-secondary text-white">
           {headerImage && (
            <Image
              src={headerImage.imageUrl}
              alt={headerImage.description}
              fill
              className="object-cover opacity-20"
              data-ai-hint={headerImage.imageHint}
            />
          )}
          <div className="relative container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold">Our Services</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-white/80">We offer a wide range of dental services to meet your needs.</p>
          </div>
        </div>
        <ServicesSection />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
