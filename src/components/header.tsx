'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { navLinks, socialLinks } from '@/lib/data.tsx';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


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
         link.subLinks ? (
            <DropdownMenu key={link.label}>
                <DropdownMenuTrigger className="flex items-center gap-1 hover:text-primary transition-colors focus:outline-none">
                    {link.label}
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    {link.subLinks.map(subLink => (
                         <DropdownMenuItem key={subLink.label} asChild>
                            <Link href={subLink.href}>{subLink.label}</Link>
                         </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
         ) : (
            <Link
            key={link.href}
            href={link.href}
            onClick={() => isMobileMenuOpen && setIsMobileMenuOpen(false)}
            className="hover:text-primary transition-colors"
          >
            {link.label}
          </Link>
         )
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
          <NavLinks />
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-secondary rounded-full">
            <Link href="#booking">View Schedule</Link>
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
            <SheetContent side="right" className="w-[300px] bg-secondary text-white">
              <div className="p-6">
                <Logo dark />
              </div>
              <div className="mt-8 flex flex-col gap-6 px-6">
                <NavLinks className="flex-col items-start gap-6" />
                <Button asChild className="w-full" variant="primary">
                  <Link href="#booking" onClick={() => setIsMobileMenuOpen(false)}>View Schedule</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
