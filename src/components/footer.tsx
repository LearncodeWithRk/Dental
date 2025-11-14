import Link from 'next/link';
import Logo from '@/components/logo';
import { navLinks, socialLinks } from '@/lib/data.tsx';
import { Button } from './ui/button';
import { Input } from './ui/input';

export default function Footer() {
  const workingHours = [
    { day: 'Mon', hours: '08:00AM - 09:00PM' },
    { day: 'Tue', hours: '08:00AM - 09:00PM' },
    { day: 'Wed', hours: '08:00AM - 09:00PM' },
    { day: 'Thu', hours: '08:00AM - 09:00PM' },
    { day: 'Fri', hours: '08:00AM - 09:00PM' },
    { day: 'Sat', hours: '08:00AM - 04:00PM' },
    { day: 'Sun', hours: 'Closed' },
  ];

  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <div className="md:col-span-4 space-y-4">
            <Logo dark />
            <p className="text-sm text-white/70">
              Dentalcare is a modern, state-of-the-art dental clinic offering a wide range of services. Our team of experienced professionals is dedicated to providing you with the highest quality care in a comfortable environment.
            </p>
            <div className='text-sm text-white/70 space-y-2'>
                <p>123 Dental Ave, New York, USA</p>
                <p>+(123) 456-7890 | +(123) 456-7891</p>
                <p>info@dentalcare.com</p>
                <p>dentalcare@gmail.com</p>
            </div>
          </div>
          
          <div className="md:col-span-3">
            <h4 className="font-semibold text-white mb-4">Working Hours</h4>
            <ul className="space-y-2 text-sm">
                {workingHours.map(item => (
                    <li key={item.day} className='flex justify-between text-white/70'>
                        <span>{item.day}</span>
                        <span>{item.hours}</span>
                    </li>
                ))}
            </ul>
          </div>

          <div className="md:col-span-5">
             <h4 className="font-semibold text-white mb-4">Newsletter</h4>
             <p className="text-sm text-white/70 mb-4">Subscribe to our newsletter for the latest news & updates.</p>
             <form className="flex">
                <Input type="email" placeholder="Email" className="rounded-r-none bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:ring-accent h-12" />
                <Button type="submit" variant="accent" className="rounded-l-none h-12 text-lg px-6">GO</Button>
             </form>
             <div className="flex space-x-2 mt-4">
              {socialLinks.map((link) => (
                <Link key={link.name} href={link.href} className="text-white/70 hover:text-accent">
                  <link.icon className="h-4 w-4" />
                  <span className="sr-only">{link.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Dentalcare. Theme by Themecurve</p>
          <div className='flex gap-4 mt-4 md:mt-0'>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white uppercase text-xs">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
