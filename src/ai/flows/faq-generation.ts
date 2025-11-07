'use server';
/**
 * @fileOverview FAQ section AI agent.
 * 
 * - generateFAQ - A function that handles the FAQ generation process.
 * - FAQInput - The input type for the generateFAQ function.
 * - FAQOutput - The return type for the generateFAQ function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FAQInputSchema = z.object({
  topic: z.string().describe('The dental topic for which FAQs are required.'),
});
export type FAQInput = z.infer<typeof FAQInputSchema>;

const FAQOutputSchema = z.object({
  faq: z.array(z.object({
    question: z.string().describe('The frequently asked question.'),
    answer: z.string().describe('The answer to the frequently asked question.'),
  })).describe('An array of frequently asked questions and their answers.'),
});
export type FAQOutput = z.infer<typeof FAQOutputSchema>;

export async function generateFAQ(input: FAQInput): Promise<FAQOutput> {
  return generateFAQFlow(input);
}

const prompt = ai.definePrompt({
  name: 'faqPrompt',
  input: {schema: FAQInputSchema},
  output: {schema: FAQOutputSchema},
  prompt: `You are an expert dental assistant, skilled at answering patient questions.

  Generate a list of frequently asked questions and answers related to the following topic:

  Topic: {{{topic}}}

  Format the questions and answers as a JSON array of objects, where each object has a \"question\" and an \"answer\" field.
  Include at least 5 questions and answers.
  Do not include any introductory or concluding remarks.
  `,
});

const generateFAQFlow = ai.defineFlow(
  {
    name: 'generateFAQFlow',
    inputSchema: FAQInputSchema,
    outputSchema: FAQOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
