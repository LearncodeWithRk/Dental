import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-doctor');

  return (
    <section className="bg-white">
      <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center py-12 md:py-24">
        <div className="space-y-6 text-center md:text-left">
          <Badge variant="outline" className="text-primary border-primary/50">Health Care Services</Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-foreground leading-tight">
            Medical & Health Care Services
          </h1>
          <p className="text-lg text-muted-foreground">
            Top-quality medical and health care services, designed for your well-being and provided with compassionate expertise.
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <Button size="lg" asChild>
              <Link href="#booking">Book Appointment</Link>
            </Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
        <div className="relative">
          {heroImage && (
            <div className="aspect-square relative">
                <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover rounded-full"
                priority
                data-ai-hint={heroImage.imageHint}
                />
            </div>
          )}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 bg-white p-4 rounded-lg shadow-lg flex items-center gap-4">
              <div>
                <p className='font-bold text-3xl text-primary'>87%</p>
                <p className='text-sm text-muted-foreground'>Patient Satisfaction</p>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}
