import { services } from '@/lib/data.tsx';
import { Card, CardContent } from '@/components/ui/card';

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {services.map((service) => (
                <Card 
                  key={service.title} 
                  className="group bg-white text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 p-6 flex flex-col items-center justify-center h-48 rounded-lg border-2 border-transparent hover:border-primary"
                >
                  <CardContent className="p-0 flex flex-col items-center gap-4">
                    <div className="text-primary group-hover:scale-110 transition-transform">
                      <service.icon className="h-14 w-14 mx-auto" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-bold text-secondary uppercase tracking-wider text-sm">{service.title}</h3>
                  </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
