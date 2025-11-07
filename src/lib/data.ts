import {
  Baby,
  ShieldAlert,
  Smile,
  Sparkles,
  Sun,
  Facebook,
  Twitter,
  Instagram,
} from 'lucide-react';
import { ImplantIcon } from '@/components/icons/implant-icon';

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#dentists', label: 'Our Dentists' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export const services = [
  {
    title: 'Teeth Cleaning',
    description: 'Professional cleaning to remove plaque and tartar, keeping your teeth and gums healthy.',
    icon: Sparkles,
  },
  {
    title: 'Teeth Whitening',
    description: 'Brighten your smile with our safe and effective in-office or take-home whitening treatments.',
    icon: Sun,
  },
  {
    title: 'Dental Implants',
    description: 'A permanent solution for missing teeth that looks and feels natural.',
    icon: ImplantIcon,
  },
  {
    title: 'Root Canal Therapy',
    description: 'Relieve pain and save your natural tooth with our expert root canal procedures.',
    icon: ShieldAlert,
  },
  {
    title: 'Orthodontics',
    description: 'Straighten your teeth and improve your bite with modern braces or clear aligners.',
    icon: Smile,
  },
  {
    title: 'Pediatric Dentistry',
    description: 'Gentle and friendly dental care for children of all ages, ensuring a positive experience.',
    icon: Baby,
  },
];

export const dentists = [
  {
    name: 'Dr. Evelyn Reed',
    specialization: 'General & Cosmetic Dentistry',
    bio: 'Dr. Reed is dedicated to providing comprehensive dental care with a focus on creating beautiful, healthy smiles. She is a graduate of the University of Pennsylvania School of Dental Medicine.',
    imageId: 'dentist-1',
  },
  {
    name: 'Dr. Samuel Chen',
    specialization: 'Orthodontics',
    bio: 'Dr. Chen specializes in correcting misaligned teeth and jaws. He uses the latest technology to provide comfortable and efficient orthodontic treatment for both adults and children.',
    imageId: 'dentist-2',
  },
  {
    name: 'Dr. Maria Garcia',
    specialization: 'Pediatric Dentistry',
    bio: 'With a warm and patient approach, Dr. Garcia makes dental visits a fun and stress-free experience for kids. She is passionate about educating families on lifelong oral health.',
    imageId: 'dentist-3',
  },
];

export const timeSlots = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '01:00 PM',
  '01:30 PM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '04:00 PM',
];

export const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
];
