import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { services } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';

export default function Services() {
  return (
    <section id="services" className="py-12 md:py-24 bg-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 md:mb-16">
            <div className='max-w-xl'>
                 <h2 className="text-3xl md:text-4xl font-bold text-secondary">Our Services</h2>
                 <p className="mt-2 text-muted-foreground">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit velit, sapien habitant integer senectus malesuada ac.
                 </p>
            </div>
            <Button asChild size="lg" className='mt-4 md:mt-0'>
                <Link href="#booking">Book an Appointment</Link>
            </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-background shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center items-center mb-6">
                    <service.icon className="h-16 w-16 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm h-12">
                    Lorem ipsum dolor sit amet, diument consectetur adipiscing elit.
                </p>
                <Button variant="link" asChild className='text-primary'>
                    <Link href="#">Learn More</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
