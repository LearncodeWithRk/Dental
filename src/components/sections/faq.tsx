'use client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { useActionState } from 'react';
import { getFaqs } from '@/app/actions';

const initialState = {
  status: 'idle' as 'idle' | 'success' | 'error',
  message: '',
  data: [],
};

export default function Faq() {
  const [state, formAction] = useActionState(getFaqs, initialState);

  return (
    <section id="faq" className="py-12 md:py-24 bg-muted/40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-semibold text-primary tracking-widest uppercase">
              AI-Powered FAQs
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-muted-foreground">
              Have a question about dental care? Enter a topic below and our AI
              will generate frequently asked questions and answers for you.
            </p>
            <form action={formAction} className="mt-6 flex gap-2">
              <Input
                name="topic"
                placeholder="e.g. Teeth Whitening"
                className="h-12"
                required
              />
              <Button type="submit" size="lg">
                Generate
              </Button>
            </form>
          </div>
          <div>
            {state.status === 'idle' && (
              <div className="text-center text-muted-foreground">
                Enter a topic to see FAQs.
              </div>
            )}

            {state.status === 'success' && state.data && (
              <Accordion type="single" collapsible className="w-full">
                {state.data.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}

            {state.status === 'error' && (
              <p className="text-destructive">{state.message}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
