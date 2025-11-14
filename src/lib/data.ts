import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { ImplantIcon } from '@/components/icons/implant-icon';
import { ToothIcon } from '@/components/icons/tooth-icon';

const OralSurgeryIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 12c-3.33 2.67-4.5 4-4.5 4S16.17 14.67 14 12c-2.17-2.67-3-4-3-4s.83 1.33 3 4c2.17 2.67 3.33 4 4.5 4.002v-8h-3c-2.17 0-3.33-1.33-4.5-4C8.83 5.33 8 4 8 4s.83 1.33 3 4c1.17 1.33 2.33 2.67 4.5 4Z"/><path d="m2.5 12-.5-2 2-2"/><path d="m11.5 2.5 2-.5 2 2"/><path d="M12 22a9.97 9.97 0 0 0 6.99-2.99"/><path d="M12 2a9.97 9.97 0 0 1 6.99 2.99"/></svg>
);

const QualityBracesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M6 3v2"/><path d="M18 3v2"/><path d="M5 7h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><path d="M10 12h.01"/><path d="M14 12h.01"/><path d="M7 15s2 1.5 5 1.5 5-1.5 5-1.5"/><path d="M6 3v2"/><path d="M18 3v2"/><path d="M5 7h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><path d="M10 12h.01"/><path d="M14 12h.01"/><path d="M7 15s2 1.5 5 1.5 5-1.5 5-1.5"/></svg>
);

export const navLinks = [
  { href: '#', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Services' },
  { href: '#dentists', label: 'Doctors' },
  { href: '#news', label: 'News' },
  { href: '#contact', label: 'Contact' },
];

export const services = [
  {
    title: 'Dental Implants',
    icon: ImplantIcon,
  },
  {
    title: 'Oral Surgery',
    icon: OralSurgeryIcon,
  },
  {
    title: 'Quality Braces',
    icon: QualityBracesIcon,
  },
  {
    title: 'Modern Anesthetic',
    icon: ToothIcon,
  },
];

export const doctors = [
  {
    name: 'Dr. Hanna Cover',
    specialization: 'Lead Consultant',
    imageId: 'doctor-1',
  },
  {
    name: 'Dr. Jeffrey John',
    specialization: 'Restorative Dentistry',
    imageId: 'doctor-2',
  },
  {
    name: 'Dr. Andrew Payne',
    specialization: 'Dental Surgeon',
    imageId: 'doctor-3',
  },
];

export const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Linkedin', icon: Linkedin, href: '#' },
];

export const newsArticles = [
    {
        title: 'Why do my gums bleed when I brush my teeth?',
        author: 'Admin',
        date: 'May 1, 2023',
        imageId: 'news-1',
        category: 'Dental Care'
    },
    {
        title: 'Advantages of computerized Denta',
        author: 'Admin',
        date: 'May 5, 2023',
        imageId: 'news-2',
        category: 'Technology'
    },
    {
        title: 'We just did our 100th successful dental surgery',
        author: 'Admin',
        date: 'May 10, 2023',
        imageId: 'news-3',
        category: 'Success Story'
    },
]
