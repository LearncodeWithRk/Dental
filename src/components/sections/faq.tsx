import { Star } from 'lucide-react';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    name: 'John Doe',
    role: 'Patient',
    avatarId: 'testimonial-patient',
    rating: 5,
    quote: "The care I received at Medica was exceptional. The doctors were attentive, and the facilities were top-notch. I felt genuinely cared for throughout my treatment. Highly recommended!",
  },
];

export default function Testimonials() {
  const patientImage = PlaceHolderImages.find(img => img.id === 'testimonial-patient');

  return (
    <section id="faq" className="py-12 md:py-24 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
             <p className="text-sm font-semibold text-primary tracking-widest uppercase">Testimonials</p>
             <h2 className="text-3xl md:text-4xl font-bold mt-2 text-white">Real Patients, Real Stories, And Our Achievements</h2>
             <p className="mt-4 text-white/70">
                Hear from our patients about their experiences and see why they trust us with their health.
             </p>
          </div>
          <div>
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card/10 border-primary/20 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'}`}
                      />
                    ))}
                  </div>
                  <p className="text-lg italic text-white/90">"{testimonial.quote}"</p>
                  <div className="flex items-center mt-6">
                    {patientImage && (
                        <Avatar className="h-14 w-14 mr-4">
                            <AvatarImage src={patientImage.imageUrl} alt={testimonial.name} data-ai-hint={patientImage.imageHint} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    )}
                    <div>
                      <p className="font-semibold text-white">{testimonial.name}</p>
                      <p className="text-sm text-white/70">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
