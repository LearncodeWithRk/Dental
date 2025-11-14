import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-doctor');

  return (
    <section className="relative h-[600px] md:h-[700px] w-full">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover object-center"
                priority
                data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative container mx-auto px-4 md:px-6 h-full flex items-center">
             <div className="grid md:grid-cols-2 gap-8 items-center">
                <div></div>
                <div className="bg-primary/90 p-8 rounded-lg text-primary-foreground">
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight uppercase">
                        Professional Dental Care
                    </h1>
                    <p className="mt-4 text-base">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                    <div className="mt-6">
                        <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
                        Read More
                        </Button>
                    </div>
                </div>
             </div>
        </div>
    </section>
  );
}
