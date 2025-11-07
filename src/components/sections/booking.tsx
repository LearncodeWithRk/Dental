'use client';

import { useState } from 'react';
import Image from 'next/image';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { doctors, services } from '@/lib/data';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const appointmentSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number.'),
  service: z.string().min(1, 'Please select a service.'),
  doctor: z.string().min(1, 'Please select a doctor.'),
  date: z.date({ required_error: 'Please select a date.' }),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

function BookingImage() {
    const bookingImage = PlaceHolderImages.find(img => img.id === 'booking-doctors');
    if (!bookingImage) return null;
    return (
        <Image 
            src={bookingImage.imageUrl}
            alt={bookingImage.description}
            width={600}
            height={600}
            className="rounded-lg object-cover"
            data-ai-hint={bookingImage.imageHint}
        />
    )
}

export default function Booking() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { name: '', phone: '' },
  });

  function onSubmit(data: AppointmentFormValues) {
    setIsLoading(true);
    console.log(data);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: 'Appointment Booked!',
        description: `Thank you, ${data.name}. Your appointment for ${data.service} on ${format(data.date, 'PPP')} is confirmed.`,
      });
      form.reset();
    }, 2000);
  }

  return (
    <section id="booking" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="hidden md:block">
            <BookingImage />
          </div>
          <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg">
            <div className="mb-8">
              <h2 className="text-3xl font-bold">Book an Appointment</h2>
              <p className="text-muted-foreground mt-2">Fill out the form below to schedule your visit.</p>
            </div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem>
                      <FormControl><Input placeholder="Your Name" {...field} className="h-12" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem>
                      <FormControl><Input placeholder="Phone Number" {...field} className="h-12" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <FormField control={form.control} name="service" render={({ field }) => (
                    <FormItem>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12"><SelectValue placeholder="Select Service" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {services.map(s => <SelectItem key={s.title} value={s.title}>{s.title}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="doctor" render={({ field }) => (
                    <FormItem>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12"><SelectValue placeholder="Select Doctor" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {doctors.map(d => <SelectItem key={d.name} value={d.name}>{d.name}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="date" render={({ field }) => (
                  <FormItem>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button variant="outline" className={cn('w-full justify-start text-left font-normal h-12', !field.value && 'text-muted-foreground')}>
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() -1)) || date.getDay() === 0 || date.getDay() === 6} initialFocus />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )} />
                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Booking...</> : 'Book Appointment'}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
