'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getFaqs } from '@/app/actions';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader } from 'lucide-react';

const initialState = {
  status: 'idle' as const,
  message: '',
  data: [
    {
      question: 'What is the best way to brush your teeth?',
      answer:
        'The best way to brush your teeth is to use a soft-bristled toothbrush and fluoride toothpaste. Use small circular motions and brush for at least two minutes, twice a day.',
    },
    {
      question: 'How often should I go to the dentist?',
      answer:
        'It is recommended to visit the dentist every six months for a check-up and cleaning. However, your dentist may recommend more frequent visits based on your oral health needs.',
    },
    {
      question: 'What are the signs of a cavity?',
      answer:
        'The signs of a cavity can include toothache, sensitivity to hot or cold, visible holes or pits in your teeth, and pain when you bite down.',
    },
  ],
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="h-12 w-full md:w-auto">
      {pending ? <Loader className="animate-spin" /> : 'Generate FAQs'}
    </Button>
  );
}

export default function Faq() {
  const [state, formAction] = useActionState(getFaqs, initialState);

  return (
    <section id="faq" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Have questions? We have answers. You can also generate your own FAQs
            about any dental topic.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <form action={formAction} className="flex flex-col md:flex-row gap-4 mb-8">
            <Input
              name="topic"
              placeholder="Enter a dental topic (e.g., 'teeth whitening')"
              className="h-12 text-base"
              required
            />
            <SubmitButton />
          </form>

          {state.status === 'error' && (
             <Alert variant="destructive" className="mb-8">
                <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}

          {state.data && state.data.length > 0 && (
            <Accordion type="single" collapsible className="w-full">
              {state.data.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-lg text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </div>
    </section>
  );
}
