import Image from 'next/image';
import { doctors } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import Link from 'next/link';

export default function Dentists() {
  return (
    <section id="dentists" className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mt-2">OUR DOCTORS</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {doctors.map((doctor) => {
            const doctorImage = PlaceHolderImages.find(img => img.id === doctor.imageId);
            return (
              <div key={doctor.name} className="text-center group">
                 {doctorImage && (
                    <div className="relative inline-block">
                        <Image
                            src={doctorImage.imageUrl}
                            alt={`Portrait of ${doctor.name}`}
                            width={150}
                            height={150}
                            className="rounded-full border-4 border-gray-200 group-hover:border-primary transition-colors duration-300"
                            data-ai-hint={doctorImage.imageHint}
                        />
                    </div>
                 )}
                  <div className="mt-4">
                    <h3 className="text-xl font-bold">{doctor.name}</h3>
                    <p className="text-muted-foreground mt-1">{doctor.specialization}</p>
                  </div>
              </div>
            );
          })}
        </div>
        <div className='text-center mt-12'>
          <Button asChild size="lg" variant="accent">
            <Link href="#">View all doctors</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
