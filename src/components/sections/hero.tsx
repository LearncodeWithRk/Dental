import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Clock, Calendar, Phone } from 'lucide-react';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-new-smile');

  return (
    <section className="relative bg-secondary text-white h-[700px] flex flex-col justify-center">
       {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover object-top opacity-30"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="relative container mx-auto px-4 md:px-6">
          <div className="max-w-2xl space-y-4">
            <p className="font-semibold uppercase tracking-wider">Dental Care For</p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight uppercase">
              Your New Smile
            </h1>
          </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-background/10 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-3 divide-x divide-white/20">
                <div className="p-6 flex items-center gap-4">
                    <Clock className="h-10 w-10 text-primary" />
                    <div>
                        <h3 className="font-bold text-lg">Working Hours</h3>
                        <p className="text-sm text-white/80">Mon - Sat: 9AM - 8PM</p>
                    </div>
                    <ArrowRight className="h-6 w-6 ml-auto text-white/50" />
                </div>
                <div className="p-6 flex items-center gap-4">
                    <Calendar className="h-10 w-10 text-primary" />
                    <div>
                        <h3 className="font-bold text-lg">Book an Appointment</h3>
                        <p className="text-sm text-white/80">Schedule your visit</p>
                    </div>
                     <ArrowRight className="h-6 w-6 ml-auto text-white/50" />
                </div>
                <div className="p-6 flex items-center gap-4">
                    <Phone className="h-10 w-10 text-primary" />
                    <div>
                        <h3 className="font-bold text-lg">Emergency Service</h3>
                        <p className="text-sm text-white/80">1-990-888-777</p>
                    </div>
                     <ArrowRight className="h-6 w-6 ml-auto text-white/50" />
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
