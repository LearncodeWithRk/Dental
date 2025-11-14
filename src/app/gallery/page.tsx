
import Footer from "@/components/footer";
import Header from "@/components/header";
import Cta from "@/components/sections/cta";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const galleryImages = [
    'testimonial-before',
    'testimonial-after',
    'doctor-1',
    'doctor-2',
    'doctor-3',
    'about-patient-care',
    'news-1',
    'news-2',
    'news-3',
    'gallery-1',
    'gallery-2',
    'gallery-3',
    'gallery-4',
    'gallery-5',
    'gallery-6',
    'gallery-7',
    'gallery-8',
];

// We are defining and accepting the props but not using them.
// This is the correct way to handle this in Next.js to avoid the "params are being enumerated" error.
type GalleryPageProps = {
  params: Record<string, string>;
  searchParams: Record<string, string | string[] | undefined>;
};
export default function GalleryPage(props: GalleryPageProps) {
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
            <h1 className="text-4xl md:text-6xl font-bold">Before & After Gallery</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-white/80">See the amazing transformations of our happy patients.</p>
          </div>
        </div>
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {galleryImages.map(id => {
                    const img = PlaceHolderImages.find(p => p.id === id);
                    if (!img) return null;
                    return (
                        <div key={id} className="w-full h-80 relative rounded-lg overflow-hidden">
                            <Image src={img.imageUrl} alt={img.description} fill className="object-cover" data-ai-hint={img.imageHint} />
                        </div>
                    )
                })}
            </div>
        </div>
        <Cta />
      </main>
      <Footer />
    </>
  );
}
