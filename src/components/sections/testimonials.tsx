import { Star } from 'lucide-react';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
  } from "@/components/ui/carousel"

const testimonials = [
  {
    name: 'David Vui',
    role: 'Patient',
    avatarId: 'testimonial-patient-1',
    rating: 5,
    quote: "The care I received at Dentalcare was exceptional. The dentists were attentive, and the facilities were top-notch. I felt genuinely cared for throughout my treatment. Highly recommended!",
  },
  {
    name: 'Sarah Jones',
    role: 'Patient',
    avatarId: 'testimonial-patient-2',
    rating: 5,
    quote: "A fantastic experience from start to finish. The staff are incredibly friendly and professional. I'm so happy with my new smile!",
  },
];

export default function Testimonials() {
  const patientImageBefore = PlaceHolderImages.find(img => img.id === 'testimonial-before');
  const patientImageAfter = PlaceHolderImages.find(img => img.id === 'testimonial-after');

  return (
    <section id="testimonials" className="py-12 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className='relative'>
                <div className='flex gap-2'>
                    {patientImageBefore && (
                        <div className='text-center'>
                             <Image src={patientImageBefore.imageUrl} alt={patientImageBefore.description} width={250} height={250} className='rounded-md' data-ai-hint={patientImageBefore.imageHint} />
                             <p className='mt-2 font-semibold'>BEFORE</p>
                        </div>
                    )}
                    {patientImageAfter && (
                        <div className='text-center'>
                            <Image src={patientImageAfter.imageUrl} alt={patientImageAfter.description} width={250} height={250} className='rounded-md' data-ai-hint={patientImageAfter.imageHint} />
                            <p className='mt-2 font-semibold'>AFTER</p>
                        </div>
                    )}
                </div>
                 <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary h-8 w-8"><path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M16.5 3.5c-1.2-1.2-2.8-2-4.5-2s-3.3.8-4.5 2"/><path d="M7 3h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/></svg>
                </div>
            </div>
            <div>
             <h2 className="text-3xl md:text-4xl font-bold mt-2">SUCCESS STORIES</h2>
            <Carousel className="mt-8" opts={{ loop: true }}>
                <CarouselContent>
                    {testimonials.map((testimonial, index) => {
                        const patientAvatar = PlaceHolderImages.find(img => img.id === testimonial.avatarId);
                        return (
                        <CarouselItem key={index}>
                             <div>
                                <p className="text-lg italic text-muted-foreground">"{testimonial.quote}"</p>
                                <div className="flex items-center mt-6">
                                    {patientAvatar && (
                                        <Avatar className="h-14 w-14 mr-4">
                                            <AvatarImage src={patientAvatar.imageUrl} alt={testimonial.name} data-ai-hint={patientAvatar.imageHint} />
                                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div>
                                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        </CarouselItem>
                    )})}
                </CarouselContent>
                <div className='mt-4'>
                    <CarouselPrevious className='static -translate-y-0' />
                    <CarouselNext className='static -translate-y-0' />
                </div>
            </Carousel>

          </div>
        </div>
      </div>
    </section>
  );
}
