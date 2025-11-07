import {
  HeartPulse,
  Stethoscope,
  Bone,
  FlaskConical,
  Activity,
  Syringe,
  Pill,
  Microscope,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from 'lucide-react';

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#dentists', label: 'Doctors' },
  { href: '#faq', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];

export const services = [
  {
    title: 'Diagnostics',
    description: 'Advanced imaging and laboratory tests for accurate diagnoses.',
    icon: HeartPulse,
  },
  {
    title: 'Cardiology',
    description: 'Expert care for heart conditions and cardiovascular health.',
    icon: Stethoscope,
  },
  {
    title: 'Orthopedics',
    description: 'Treatment for bones, joints, ligaments, tendons, and muscles.',
    icon: Bone,
  },
  {
    title: 'Laboratory',
    description: 'Comprehensive lab services for precise and timely results.',
    icon: FlaskConical,
  },
    {
    title: 'Neurology',
    description: 'Specialized care for disorders of the nervous system.',
    icon: Activity,
  },
  {
    title: 'Vaccine',
    description: 'Preventive immunizations for all ages to protect your health.',
    icon: Syringe,
  },
  {
    title: 'Pharmacy',
    description: 'Convenient access to medications and expert pharmaceutical advice.',
    icon: Pill,
  },
  {
    title: 'MRI',
    description: 'Detailed imaging services for accurate diagnosis and treatment planning.',
    icon: Microscope,
  },
];

export const doctors = [
  {
    name: 'Dr. Evelyn Reed',
    specialization: 'Cardiologist',
    bio: 'Dr. Reed is dedicated to providing comprehensive dental care with a focus on creating beautiful, healthy smiles. She is a graduate of the University of Pennsylvania School of Dental Medicine.',
    imageId: 'doctor-1',
  },
  {
    name: 'Dr. Samuel Chen',
    specialization: 'Neurologist',
    bio: 'Dr. Chen specializes in correcting misaligned teeth and jaws. He uses the latest technology to provide comfortable and efficient orthodontic treatment for both adults and children.',
    imageId: 'doctor-2',
  },
  {
    name: 'Dr. Maria Garcia',
    specialization: 'Pediatrician',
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
