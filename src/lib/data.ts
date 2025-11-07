import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Sparkles,
  Wind,
} from 'lucide-react';
import { ImplantIcon } from '@/components/icons/implant-icon';
import { ToothIcon } from '@/components/icons/tooth-icon';


export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#dentists', label: 'Dentists' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export const services = [
  {
    title: 'Teeth Whitening',
    description: 'Brighten your smile with our professional teeth whitening services.',
    icon: Sparkles,
  },
  {
    title: 'Dental Implants',
    description: 'Restore your smile with our durable and natural-looking dental implants.',
    icon: ImplantIcon,
  },
  {
    title: 'Check-ups',
    description: 'Regular check-ups to maintain your oral health and prevent problems.',
    icon: ToothIcon,
  },
  {
    title: 'Airflow Polishing',
    description: 'Advanced cleaning to remove stains and leave your teeth feeling fresh.',
    icon: Wind,
  },
    {
    title: 'Orthodontics',
    description: 'Straighten your teeth and correct your bite with our orthodontic treatments.',
    icon: ToothIcon,
  },
  {
    title: 'Root Canal',
    description: 'Save your natural teeth with our expert root canal therapy.',
    icon: ImplantIcon,
  },
  {
    title: 'Cosmetic Dentistry',
    description: 'Enhance the appearance of your smile with our cosmetic procedures.',
    icon: Sparkles,
  },
  {
    title: 'Pediatric Dentistry',
    description: 'Gentle and friendly dental care for children of all ages.',
    icon: ToothIcon,
  },
];

export const doctors = [
  {
    name: 'Dr. Evelyn Reed',
    specialization: 'General Dentist',
    bio: 'Dr. Reed is dedicated to providing comprehensive dental care with a focus on creating beautiful, healthy smiles. She is a graduate of the University of Pennsylvania School of Dental Medicine.',
    imageId: 'doctor-1',
  },
  {
    name: 'Dr. Samuel Chen',
    specialization: 'Orthodontist',
    bio: 'Dr. Chen specializes in correcting misaligned teeth and jaws. He uses the latest technology to provide comfortable and efficient orthodontic treatment for both adults and children.',
    imageId: 'doctor-2',
  },
  {
    name: 'Dr. Maria Garcia',
    specialization: 'Pediatric Dentist',
    bio: 'With a warm and patient approach, Dr. Garcia makes dental visits a fun and stress-free experience for kids. She is passionate about educating families on lifelong oral health.',
    imageId: 'doctor-3',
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
  { name: 'Linkedin', icon: Linkedin, href: '#' },
];
