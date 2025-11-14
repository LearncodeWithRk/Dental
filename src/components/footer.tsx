import Link from 'next/link';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { socialLinks } from '@/lib/data';
import { Mail, MapPin, Phone } from 'lucide-react';

const quickLinks = [
    { href: '/about', label: 'About Us' },
    { href: '/services', label: 'Services' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/faq', label: 'FAQ' },
    { href: '/booking', label: 'Appointment' },
    { href: '/contact', label: 'Contact Us' },
];

const contactInfo = [
    { icon: Phone, text: '+1 234 567 890', href: 'tel:+1234567890' },
    { icon: Mail, text: 'contact@trusmile.com', href: 'mailto:contact@trusmile.com' },
    { icon: MapPin, text: '95 Brooklyn, New York 11213, US', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <Logo dark />
            <p className="text-sm text-white/70">
              TRUSMILE is a leading dental clinic that provides high-quality dental care to patients of all ages.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-white/70 hover:text-primary transition-colors">
                  <link.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3">
              {contactInfo.map(info => (
                <li key={info.text} className="flex items-start gap-3">
                  <info.icon className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                  <a href={info.href} className="text-white/70 hover:text-primary transition-colors">
                    {info.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
            <p className="text-sm text-white/70 mb-4">Subscribe to our newsletter to get the latest updates.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Your Email" className="bg-white/10 border-white/20 text-white placeholder:text-white/50" />
              <Button type="submit" variant='primary' className="shrink-0">Subscribe</Button>
            </form>
          </div>

        </div>
        <div className="mt-12 border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/60 text-center md:text-left">
              &copy; {new Date().getFullYear()} TRUSMILE. All Rights Reserved.
            </p>
            <div className="flex gap-4">
                <Link href="/privacy" className="text-sm text-white/60 hover:text-primary">Privacy Policy</Link>
                <Link href="/terms" className="text-sm text-white/60 hover:text-primary">Terms of Service</Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
