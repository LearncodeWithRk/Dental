import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { ImplantIcon } from '@/components/icons/implant-icon';
import { ToothIcon } from '@/components/icons/tooth-icon';

const CosmeticDentistryIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M16.5 3.5c-1.2-1.2-2.8-2-4.5-2s-3.3.8-4.5 2"/><path d="M7 3h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M10.25 8.25 9.5 7.5l-.75.75"/><path d="M14.5 7.5l.75.75.75-.75"/><path d="M14.25 12.25 15 13l.75-.75"/><path d="M9.75 12.25 9 13l-.75-.75"/></svg>
);

const BracesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M16.5 3.5c-1.2-1.2-2.8-2-4.5-2s-3.3.8-4.5 2"/><path d="M7 3h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M8 12h8"/><path d="M10 9v6"/><path d="M14 9v6"/><rect x="11" y="8" width="2" height="2" fill="currentColor"/><rect x="11" y="14" width="2" height="2" fill="currentColor"/></svg>
);

const OralHygieneIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M16.5 3.5c-1.2-1.2-2.8-2-4.5-2s-3.3.8-4.5 2"/><path d="M7 3h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M18 9h-2a2 2 0 0 0-2 2v1" stroke="currentColor" strokeWidth="2"/><path d="M20 11.5v-1a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5Z" fill="currentColor" /></svg>
);

const DentalTreatmentIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M16.5 3.5c-1.2-1.2-2.8-2-4.5-2s-3.3.8-4.5 2"/><path d="M7 3h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M12 7.5a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1 5 0Z" fill="currentColor"/></svg>
);

const DentalSurgeryIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M6 16v-1.42a2 2 0 0 1 1.05-1.78l8-4.58a2 2 0 0 1 2.9 1.78V16"/><path d="M6 16v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2"/><path d="M6 16h12"/><path d="M17 16l-1-9-4 2.5-4-2.5-1 9"/><path d="M4 11h16"/><path d="M9 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" fill="currentColor"/><path d="M14 3h2"/></svg>
);


export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '#services', label: 'Services', subLinks: [
    {href: '#services-all', label: 'All Services'},
    {href: '#services-general', label: 'General Dentistry'},
    {href: '#services-surgery', label: 'Dental Surgery'},
  ]},
  { href: '#dentists', label: 'Doctors', subLinks: [
    {href: '#doctors-all', label: 'Our Doctors'},
    {href: '#doctors-profiles', label: 'Doctor Profiles'},
  ]},
  { href: '#news', label: 'Blog', subLinks: [
    {href: '#blog-grid', label: 'Blog Grid'},
    {href: '#blog-post', label: 'Blog Post'},
  ] },
  { href: '#shop', label: 'Shop' },
  { href: '#pages', label: 'Pages' },
];

export const services = [
  {
    title: 'Cosmetic Dentistry',
    icon: CosmeticDentistryIcon,
  },
  {
    title: 'Orthodontics',
    icon: BracesIcon,
  },
  {
    title: 'Oral Hygiene',
    icon: OralHygieneIcon,
  },
  {
    title: 'Dental Treatment',
    icon: DentalTreatmentIcon,
  },
  {
    title: 'Dental Surgery',
    icon: DentalSurgeryIcon,
  },
  {
    title: 'Dental Implants',
    icon: ImplantIcon,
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
