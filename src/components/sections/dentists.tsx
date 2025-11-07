import Image from 'next/image';
import { doctors } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '../ui/button';
import Link from 'next/link';

export default function Dentists() {
  return (
    <section id="dentists" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <p className="text-sm font-semibold text-primary tracking-widest uppercase">Our Team</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Highly Qualified Team</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {doctors.map((doctor) => {
            const doctorImage = PlaceHolderImages.find(img => img.id === doctor.imageId);
            return (
              <Card key={doctor.name} className="overflow-hidden text-center group">
                <CardHeader className="p-0 relative">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    {doctorImage && (
                      <Image
                        src={doctorImage.imageUrl}
                        alt={`Portrait of ${doctor.name}`}
                        width={400}
                        height={500}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint={doctorImage.imageHint}
                      />
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </CardHeader>
                <CardContent className="p-6 relative -mt-16 z-10">
                  <div className="bg-card p-4 rounded-lg shadow-md">
                    <CardTitle className="text-xl">{doctor.name}</CardTitle>
                    <p className="text-primary font-medium mt-1">{doctor.specialization}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className='text-center mt-12'>
          <Button asChild size="lg">
            <Link href="#">View All Doctors</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
