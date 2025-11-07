'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Bot, Loader2 } from 'lucide-react';
import { getFaqs } from '@/app/actions';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const initialState = {
  status: 'idle' as const,
  message: '',
  data: [
    {
      question: 'What should I do in a dental emergency?',
      answer: 'If you have a dental emergency, it is important to see a dentist as soon as possible. Common dental emergencies include a broken tooth, a knocked-out tooth, or a severe toothache. In the meantime, you can rinse your mouth with warm water and apply a cold compress to the outside of your cheek to reduce swelling.',
    },
    {
      question: 'How often should I see the dentist?',
      answer: 'For most people, it is recommended to see a dentist for a check-up and cleaning every six months. However, your dentist may recommend more frequent visits depending on your oral health needs.',
    },
  ],
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
      Generate FAQ
    </Button>
  );
}

export default function Faq() {
  const [state, formAction] = useActionState(getFaqs, initialState);

  return (
    <section id="faq" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
            <p className="mt-4 text-foreground/70">
              Have a question about a dental procedure? Use our AI-powered tool to get instant answers.
            </p>
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="text-lg">AI FAQ Generator</CardTitle>
                <CardDescription>Enter a topic to generate FAQs.</CardDescription>
              </CardHeader>
              <CardContent>
                <form action={formAction} className="space-y-4">
                  <div>
                    <Label htmlFor="topic">Dental Topic</Label>
                    <Input id="topic" name="topic" placeholder="e.g., Teeth Whitening" className="mt-1" />
                  </div>
                  <SubmitButton />
                  {state.status === 'error' && state.message && (
                    <p className="text-sm font-medium text-destructive mt-2">{state.message}</p>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-2">
            {state.status === 'success' && state.data && state.data.length > 0 ? (
              <Accordion type="single" collapsible className="w-full">
                {state.data.map((item, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none text-foreground/80">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <Accordion type="single" collapsible className="w-full">
                {initialState.data.map((item, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent className="prose prose-sm max-w-none text-foreground/80">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
            
            {state.status === 'error' && state.message && state.data === undefined && (
              <Alert variant="destructive">
                <Bot className="h-4 w-4" />
                <AlertTitle>Generation Failed</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
