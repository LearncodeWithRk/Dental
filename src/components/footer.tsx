import Link from 'next/link';
import Image from 'next/image';
import Logo from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { navLinks, socialLinks } from '@/lib/data';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-placeholder');

  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <div className="md:col-span-4 space-y-4">
            <Logo />
            <p className="text-sm text-foreground/70">
              Providing exceptional dental care with a personal touch. Your health and comfort are our top priorities.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-foreground/70 hover:text-primary">
                  <link.icon className="h-5 w-5" />
                  <span className="sr-only">{link.name}</span>
                </Link>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-semibold mb-3">Navigate</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-foreground/70 hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li><Link href="#booking" className="text-sm text-foreground/70 hover:text-primary">Book Now</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="font-semibold mb-3">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <p className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 mt-1 shrink-0" />
                <span>123 Dental Ave, Smileytown, ST 12345</span>
              </p>
              <p className="flex items-center">
                <Phone className="h-4 w-4 mr-2 shrink-0" />
                <a href="tel:+1234567890" className="hover:text-primary">(123) 456-7890</a>
              </p>
              <p className="flex items-center">
                <Mail className="h-4 w-4 mr-2 shrink-0" />
                <a href="mailto:contact@dentalflow.com" className="hover:text-primary">contact@dentalflow.com</a>
              </p>
            </div>
            <div>
              <h5 className="font-semibold mt-4 mb-2 text-sm">Hours</h5>
              <p className="text-sm text-foreground/70">Mon - Fri: 9:00 AM - 5:00 PM</p>
              <p className="text-sm text-foreground/70">Sat - Sun: Closed</p>
            </div>
          </div>

          <div className="md:col-span-3">
             <h4 className="font-semibold mb-3">Our Location</h4>
            {mapImage && (
              <div className="aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover"
                  data-ai-hint={mapImage.imageHint}
                />
              </div>
            )}
          </div>
        </div>
        
        <div className="border-t mt-8 pt-6 text-center text-sm text-foreground/60">
          <p>&copy; {new Date().getFullYear()} DentalFlow. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
