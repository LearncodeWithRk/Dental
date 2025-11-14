
'use client';

import { useState } from 'react';
import Footer from "@/components/footer";
import Header from "@/components/header";
import Cta from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Mail, MessageSquare, User } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

// We are defining and accepting the props but not using them.
// This is the correct way to handle this in Next.js to avoid the "params are being enumerated" error.
type ContactPageProps = {
  params: Record<string, string>;
  searchParams: Record<string, string | string[] | undefined>;
};
export default function ContactPage(props: ContactPageProps) {
  const headerImage = PlaceHolderImages.find(img => img.id === 'about-header');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const { toast } = useToast();

  const handleWhatsAppMessage = () => {
    if (!name || !email || !message) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out your name, email, and message.',
      });
      return;
    }

    const intro = "I have a question:";
    const details = [
      `*Name*: ${name}`,
      `*Email*: ${email}`,
      `*Message*: ${message}`,
    ]
      .filter(Boolean)
      .join('\n');

    const fullMessage = encodeURIComponent(`${intro}\n\n${details}`);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=919599695872&text=${fullMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <Header />
      <main>
        <div className="relative py-12 md:py-24 bg-secondary text-white">
           {headerImage && (
            <Image
              src={headerImage.imageUrl}
              alt={headerImage.description}
              fill
              className="object-cover opacity-20"
              data-ai-hint={headerImage.imageHint}
            />
          )}
          <div className="relative container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold">Contact Us</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-white/80">We'd love to hear from you. Send us a message and we'll get back to you as soon as possible.</p>
          </div>
        </div>
        <div className="bg-background py-12 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-2xl mx-auto">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-secondary mb-6 text-center">Send us a Message</h2>
                    <div className="space-y-6">
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                        type="text"
                        placeholder="Your Name"
                        required
                        className="pl-10 h-12"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                        type="email"
                        placeholder="Your Email"
                        required
                        className="pl-10 h-12"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    
                    <div className="relative">
                        <MessageSquare className="absolute left-3 top-4 h-5 w-5 text-muted-foreground" />
                        <Textarea
                        placeholder="Your message"
                        rows={5}
                        className="pl-10"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        />
                    </div>
                    </div>

                    <Button size="lg" className="w-full bg-green-500 hover:bg-green-600 text-white mt-6" onClick={handleWhatsAppMessage}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mr-2 h-6 w-6"
                    >
                        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM17.47 14.38c-.29-.14-1.71-.84-1.97-.94-.27-.1-.46-.14-.66.14s-.74.94-.91 1.13c-.17.19-.34.21-.63.07s-1.22-.45-2.32-1.43c-.86-.76-1.44-1.71-1.6-2c-.17-.29 0-.46.14-.6s.29-.36.44-.54c.14-.17.19-.29.29-.48.1-.19.05-.38-.02-.52s-.66-1.58-.9-2.17c-.24-.58-.48-.5-.66-.5h-.6c-.19 0-.48.07-.74.31-.26.24-1 1-1 2.44s1.03 2.84 1.17 3.03c.14.19 2 3.19 4.86 4.26.68.29 1.22.46 1.63.58.61.19 1.17.16 1.62.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.07-.1-.22-.16-.46-.29z"></path>
                    </svg>
                    Send via WhatsApp
                    </Button>
                </div>
                </div>
            </div>
        </div>
        <Cta />
      </main>
      <Footer />
    </>
  );
}
