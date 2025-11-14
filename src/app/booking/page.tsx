
'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Phone, User, Mail, MessageSquare } from 'lucide-react';
import Link from 'next/link';

import Footer from '@/components/footer';
import Header from '@/components/header';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function BookingPage() {
  const [date, setDate] = useState<Date>();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Here you would typically handle form submission, e.g., send data to a server.
    // For this example, we'll just show a success message.
    toast({
      title: 'Appointment Request Sent!',
      description: 'Thank you for your request. We will contact you shortly to confirm your appointment.',
    });
    // Reset form fields
    (e.target as HTMLFormElement).reset();
    setDate(undefined);
  };

  return (
    <>
      <Header />
      <main>
        <div className="py-12 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-secondary">Book an Appointment</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              Ready to schedule your visit? Fill out the form below or contact us via WhatsApp.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 gap-12">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-secondary mb-6 text-center">Request an Appointment</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input type="text" placeholder="Your Name" required className="pl-10 h-12" />
                        </div>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input type="email" placeholder="Your Email" required className="pl-10 h-12" />
                        </div>
                         <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input type="tel" placeholder="Your Phone Number" required className="pl-10 h-12" />
                        </div>
                        
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button
                                variant={'outline'}
                                className={cn(
                                'w-full justify-start text-left font-normal h-12',
                                !date && 'text-muted-foreground'
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, 'PPP') : <span>Pick a date</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                    mode="single"
                                    selected={date}
                                    onSelect={setDate}
                                    initialFocus
                                />
                            </PopoverContent>
                        </Popover>

                        <div className="relative">
                             <MessageSquare className="absolute left-3 top-4 h-5 w-5 text-muted-foreground" />
                            <Textarea placeholder="What service are you interested in?" rows={4} className="pl-10"/>
                        </div>

                        <Button type="submit" size="lg" className="w-full">
                            Send Request
                        </Button>
                    </form>

                     <div className="flex items-center my-6">
                        <div className="flex-grow border-t border-muted"></div>
                        <span className="flex-shrink mx-4 text-muted-foreground">OR</span>
                        <div className="flex-grow border-t border-muted"></div>
                    </div>
                    
                    <Button asChild size="lg" className="w-full bg-green-500 hover:bg-green-600 text-white">
                        <Link href="https://api.whatsapp.com/send?phone=919599695872&text=I'd%20like%20to%20book%20a%20dental%20service.">
                           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-6 w-6"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM17.47 14.38c-.29-.14-1.71-.84-1.97-.94-.27-.1-.46-.14-.66.14s-.74.94-.91 1.13c-.17.19-.34.21-.63.07s-1.22-.45-2.32-1.43c-.86-.76-1.44-1.71-1.6-2c-.17-.29 0-.46.14-.6s.29-.36.44-.54c.14-.17.19-.29.29-.48.1-.19.05-.38-.02-.52s-.66-1.58-.9-2.17c-.24-.58-.48-.5-.66-.5h-.6c-.19 0-.48.07-.74.31-.26.24-1 1-1 2.44s1.03 2.84 1.17 3.03c.14.19 2 3.19 4.86 4.26.68.29 1.22.46 1.63.58.61.19 1.17.16 1.62.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.07-.1-.22-.16-.46-.29z"></path></svg>
                           Book via WhatsApp
                        </Link>
                    </Button>
                </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
