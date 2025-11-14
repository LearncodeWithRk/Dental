import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { ImplantIcon } from '@/components/icons/implant-icon';
import { ToothIcon } from '@/components/icons/tooth-icon';

const GeneralDentistryIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
);

const OralSurgeryIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18.5,2.153a2.53,2.53,0,0,0-3.578,0L5.344,11.73a1,1,0,0,0,0,1.414l5.513,5.513a1,1,0,0,0,1.414,0l9.578-9.578a2.53,2.53,0,0,0,0-3.578Z"/><path d="M12.5,18.847,5.08,20.62a2,2,0,0,1-2.22-2.22l1.773-7.426"/><polyline points="15 6 18 9 9 18 6 15 15 6"/><line x1="2" y1="22" x2="6" y2="18"/></svg>
);

const ToothDecayIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M16.5 3.5c-1.2-1.2-2.8-2-4.5-2s-3.3.8-4.5 2"/><path d="M7 3h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M15 8v4H9V8Z" fill="currentColor"/></svg>
);

const TeethWhiteningIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M16.5 3.5c-1.2-1.2-2.8-2-4.5-2s-3.3.8-4.5 2"/><path d="M7 3h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="m14.5 7.5 3 3"/><path d="m17.5 7.5-3 3"/></svg>
);

const BracesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M16.5 3.5c-1.2-1.2-2.8-2-4.5-2s-3.3.8-4.5 2"/><path d="M7 3h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M8 12h8"/><path d="M10 9v6"/><path d="M14 9v6"/></svg>
);

const CosmeticDentistryIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M7 21v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M16.5 3.5c-1.2-1.2-2.8-2-4.5-2s-3.3.8-4.5 2"/><path d="M7 3h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M4 7h16"/><path d="M4 15h16"/></svg>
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
    title: 'General Dentistry',
    icon: GeneralDentistryIcon,
  },
  {
    title: 'Dental Surgery',
    icon: OralSurgeryIcon,
  },
  {
    title: 'Tooth Decay',
    icon: ToothDecayIcon,
  },
  {
    title: 'Teeth Whitening',
    icon: TeethWhiteningIcon,
  },
  {
    title: 'Teeth Braces',
    icon: BracesIcon,
  },
  {
    title: 'Cosmetic Dentistry',
    icon: CosmeticDentistryIcon,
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
