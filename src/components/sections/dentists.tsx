import Image from 'next/image';
import { doctors, socialLinks } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default function Dentists() {
  return (
    <section id="dentists" className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-secondary">MEET OUR DOCTORS</h2>
          <p className="mt-2 text-muted-foreground">
            Our team of dedicated and experienced dental professionals is here to provide you with the highest quality care.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor) => {
            const doctorImage = PlaceHolderImages.find(img => img.id === doctor.imageId);
            return (
              <Card key={doctor.name} className="group overflow-hidden text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                {doctorImage && (
                  <div className="relative bg-gray-100">
                    <Image
                      src={doctorImage.imageUrl}
                      alt={`Portrait of ${doctor.name}`}
                      width={400}
                      height={400}
                      className="object-cover object-top w-full h-80 grayscale group-hover:grayscale-0 transition-all duration-500"
                      data-ai-hint={doctorImage.imageHint}
                    />
                     <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {socialLinks.map((link) => (
                            <Link key={link.name} href={link.href} className="bg-white/80 backdrop-blur-sm p-2 rounded-full text-secondary hover:bg-primary hover:text-white transition-colors">
                                <link.icon className="h-5 w-5" />
                            </Link>
                        ))}
                    </div>
                  </div>
                )}
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-secondary">{doctor.name}</h3>
                  <p className="text-primary font-medium mt-1">{doctor.specialization}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
