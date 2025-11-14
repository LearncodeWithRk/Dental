'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, Mail, MapPin, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { navLinks, socialLinks } from '@/lib/data';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const TopBar = () => (
    <div className="bg-secondary text-secondary-foreground text-sm py-2">
        <div className="container mx-auto flex justify-between items-center px-4 md:px-6">
            <div className="flex items-center gap-6">
                <div className='flex items-center gap-2'>
                    <MapPin className='h-4 w-4 text-primary'/>
                    <span>95 Brooklyn, New York 11213, US</span>
                </div>
                <div className='flex items-center gap-2'>
                    <Mail className='h-4 w-4 text-primary'/>
                    <span>contact@trusmile.com</span>
                </div>
            </div>
            <div className="flex items-center gap-4">
                {socialLinks.map((link) => (
                    <Link key={link.name} href={link.href} className="hover:text-primary transition-colors">
                        <link.icon className="h-4 w-4" />
                    </Link>
                ))}
            </div>
        </div>
    </div>
)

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
    <nav className={cn('flex items-center gap-6 text-sm font-semibold uppercase', className)}>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => isMobileMenuOpen && setIsMobileMenuOpen(false)}
          className="hover:text-primary transition-colors text-2xl"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? 'bg-secondary' : 'bg-secondary/80 backdrop-blur-sm'
      )}>
      <TopBar />
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6 text-white">
        <Link href="/">
          <Logo dark />
        </Link>
        
        <div className="hidden lg:flex items-center gap-8">
            <nav className={cn('flex items-center gap-6 text-sm font-semibold uppercase')}>
                {navLinks.map((link) => (
                    <Link
                    key={link.href}
                    href={link.href}
                    className="hover:text-primary transition-colors"
                    >
                    {link.label}
                    </Link>
                ))}
            </nav>
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-secondary rounded-full">
            <Link href="/booking">View Schedule</Link>
          </Button>
        </div>

        <div className="lg:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full h-full bg-secondary text-white p-0">
                <SheetHeader>
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    A list of navigation links for the site.
                  </SheetDescription>
                </SheetHeader>
                <div className='flex justify-between items-center p-4 border-b border-white/20'>
                    <Logo dark />
                     <SheetClose asChild>
                        <Button variant="ghost" size="icon">
                            <X className="h-6 w-6" />
                            <span className="sr-only">Close menu</span>
                        </Button>
                    </SheetClose>
                </div>
              <div className="mt-8 flex flex-col items-center justify-center gap-6 px-6 h-[calc(100vh-100px)]">
                <NavLinks className="flex-col items-center gap-8" />
                <Button asChild className="w-full max-w-xs mt-8" variant="primary" size="lg">
                  <Link href="/booking" onClick={() => setIsMobileMenuOpen(false)}>View Schedule</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
