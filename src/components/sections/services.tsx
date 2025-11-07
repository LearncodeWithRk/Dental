import { services } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-12 md:py-24 bg-muted/40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <p className="text-sm font-semibold text-primary tracking-widest uppercase">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Explore Our Wellness Services</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className={`text-center transition-all duration-300 hover:shadow-xl ${index === 5 ? 'bg-primary text-primary-foreground' : 'bg-card'}`}
            >
              <CardHeader className="items-center">
                <div className={`p-4 rounded-full ${index === 5 ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
                  <service.icon className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="mb-2 text-lg">{service.title}</CardTitle>
                <p className={`text-sm ${index === 5 ? 'text-white/80' : 'text-muted-foreground'}`}>{service.description}</p>
                <Button variant="ghost" size="sm" className={`mt-4 ${index === 5 ? 'text-white hover:bg-white/20' : 'text-primary hover:bg-primary/10'}`}>
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
