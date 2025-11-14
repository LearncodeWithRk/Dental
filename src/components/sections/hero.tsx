import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-dental-care');

  return (
    <section className="bg-muted/30">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight uppercase text-secondary">
              Professional Dental Care
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We provide top-quality dental services to ensure your smile is
              healthy and bright. Our experienced team uses the latest
              technology to offer you the best care.
            </p>
            <div className="mt-6 flex gap-4">
              <Button size="lg" asChild>
                <Link href="#services">Our Services</Link>
              </Button>
              <Button size="lg" variant="outline">
                Read More
              </Button>
            </div>
          </div>
          <div className="relative h-80 md:h-96">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover rounded-lg shadow-lg"
                priority
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
