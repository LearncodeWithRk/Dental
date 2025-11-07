import Link from 'next/link';
import Logo from '@/components/logo';
import { navLinks, socialLinks } from '@/lib/data';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export default function Footer() {
  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground pt-12 md:pt-24 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <div className="md:col-span-4 space-y-4">
            <Logo dark />
            <p className="text-sm text-white/70">
              Our team of dedicated professionals is committed to providing you with the highest quality medical care.
            </p>
            <div className="flex space-x-2">
              {socialLinks.map((link) => (
                <Button key={link.name} variant="outline" size="icon" className="bg-transparent border-white/20 hover:bg-primary hover:border-primary text-white">
                  <link.icon className="h-4 w-4" />
                  <span className="sr-only">{link.name}</span>
                </Button>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li><Link href="#booking" className="text-sm text-white/70 hover:text-primary">Book Now</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-semibold text-white mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <p className="flex items-start">
                <MapPin className="h-4 w-4 mr-3 mt-1 shrink-0 text-primary" />
                <span className='text-white/70'>123 Health St, Wellness City, 12345</span>
              </p>
              <p className="flex items-center">
                <Phone className="h-4 w-4 mr-3 shrink-0 text-primary" />
                <a href="tel:+1234567890" className="hover:text-primary text-white/70">(123) 456-7890</a>
              </p>
              <p className="flex items-center">
                <Mail className="h-4 w-4 mr-3 shrink-0 text-primary" />
                <a href="mailto:contact@medica.com" className="hover:text-primary text-white/70">contact@medica.com</a>
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
             <h4 className="font-semibold text-white mb-4">Newsletter</h4>
             <p className="text-sm text-white/70 mb-4">Subscribe to our newsletter to get the latest updates.</p>
             <form className="flex">
                <Input type="email" placeholder="Your email" className="rounded-r-none bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:ring-primary" />
                <Button type="submit" className="rounded-l-none">Subscribe</Button>
             </form>
          </div>
        </div>
        
        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Medica. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
