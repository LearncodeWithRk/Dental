import Image from 'next/image';
import { dentists } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Dentists() {
  return (
    <section id="dentists" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">Meet Our Dentists</h2>
          <p className="mt-4 text-foreground/70">
            Our team of experienced and compassionate dentists is here to provide you with the best possible care.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dentists.map((dentist) => {
            const dentistImage = PlaceHolderImages.find(img => img.id === dentist.imageId);
            return (
              <Card key={dentist.name} className="overflow-hidden">
                <CardHeader className="flex flex-col items-center text-center p-6">
                  <Avatar className="w-32 h-32 mb-4 border-4 border-primary/20">
                    {dentistImage && (
                       <AvatarImage src={dentistImage.imageUrl} alt={`Portrait of ${dentist.name}`} data-ai-hint={dentistImage.imageHint} />
                    )}
                    <AvatarFallback>{dentist.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-xl">{dentist.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{dentist.specialization}</CardDescription>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <p className="text-sm text-foreground/70 text-center">{dentist.bio}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
