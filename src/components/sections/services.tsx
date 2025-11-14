import { services } from '@/lib/data.tsx';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const serviceColors = [
    'bg-secondary',
    'bg-red-500',
    'bg-teal-400',
    'bg-blue-400',
];

export default function Services() {
  const doctorImage = PlaceHolderImages.find(img => img.id === 'services-doctor');
  
  return (
    <section id="services" className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
                {doctorImage && (
                    <Image 
                        src={doctorImage.imageUrl}
                        alt={doctorImage.description}
                        width={500}
                        height={600}
                        className="rounded-lg object-cover"
                        data-ai-hint={doctorImage.imageHint}
                    />
                )}
            </div>
            <div className="grid grid-cols-2 gap-4">
                {services.slice(0, 4).map((service, index) => (
                    <Card 
                    key={service.title} 
                    className={cn(
                        "text-center transition-all duration-300 hover:shadow-xl p-6 flex flex-col items-center justify-center h-48 rounded-lg",
                        serviceColors[index % serviceColors.length]
                    )}
                    >
                    <CardContent className="p-0">
                        <div className="text-white mb-2">
                        <service.icon className="h-10 w-10 mx-auto" strokeWidth={1.5} />
                        </div>
                        <h3 className="font-semibold text-white uppercase tracking-wider">{service.title}</h3>
                    </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
