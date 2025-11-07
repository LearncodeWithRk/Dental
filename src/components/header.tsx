'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { navLinks } from '@/lib/data';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLinks = ({ className }: { className?: string }) => (
    <nav className={cn('flex items-center gap-6', className)}>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => setIsMobileMenuOpen(false)}
          className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-background">
      <div className="hidden md:block bg-muted/40 py-2 text-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <span>(123) 456-7890</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span>123 Health St, Wellness City</span>
            </div>
          </div>
          <div>
            <Link href="#" className="font-medium hover:text-primary">Login / Register</Link>
          </div>
        </div>
      </div>
      <div
        className={cn(
          'transition-all duration-300 border-b',
          isScrolled ? 'shadow-sm' : 'border-transparent'
        )}
      >
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Link href="/">
            <Logo />
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <NavLinks />
            <Button asChild>
              <Link href="#booking">Get Appointment</Link>
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="p-6">
                  <Logo />
                </div>
                <div className="mt-8 flex flex-col gap-6 px-6">
                  <NavLinks className="flex-col items-start gap-6" />
                  <Button asChild className="w-full">
                    <Link href="#booking" onClick={() => setIsMobileMenuOpen(false)}>Get Appointment</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
