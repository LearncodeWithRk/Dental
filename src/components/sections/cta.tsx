import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

export default function Cta() {
  const ctaImage = PlaceHolderImages.find(img => img.id === 'cta-background');

  return (
    <section id="booking" className="relative py-20 md:py-32 text-center bg-secondary text-white">
      {ctaImage && (
        <Image
          src={ctaImage.imageUrl}
          alt={ctaImage.description}
          fill
          className="object-cover opacity-20"
          data-ai-hint={ctaImage.imageHint}
        />
      )}
      <div className="relative container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold">Schedule an Appointment Today</h2>
          <p className="mt-4 text-lg text-white/80">
            Your smile is our priority. Contact us to book your appointment and let us take care of your dental health. We are here to help you achieve a healthy and beautiful smile.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/booking">Book an Appointment</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
