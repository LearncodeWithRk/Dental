import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-foreground">
            Your Smile, Our Priority
          </h1>
          <p className="text-lg md:text-xl text-foreground/80">
            Experience modern, gentle dental care in a calm and welcoming environment.
          </p>
          <Button size="lg" asChild>
            <Link href="#booking">Book an Appointment</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
