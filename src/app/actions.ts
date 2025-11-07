
'use server';

import { generateFAQ, type FAQInput, type FAQOutput } from '@/ai/flows/faq-generation';

type FormState = {
  status: 'error' | 'success' | 'idle';
  message: string;
  data?: FAQOutput['faq'];
}

export async function getFaqs(prevState: FormState, formData: FormData): Promise<FormState> {
  const topic = formData.get('topic');

  if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
    return { status: 'error', message: 'Please enter a topic.' };
  }

  try {
    const result = await generateFAQ({ topic });
    if (!result.faq || result.faq.length === 0) {
      return { status: 'error', message: 'Could not generate FAQs for this topic. Please try another.' };
    }
    return { status: 'success', message: 'FAQs generated successfully!', data: result.faq };
  } catch (error) {
    console.error('Error generating FAQ:', error);
    return { status: 'error', message: 'An unexpected error occurred. Please try again later.' };
  }
}
