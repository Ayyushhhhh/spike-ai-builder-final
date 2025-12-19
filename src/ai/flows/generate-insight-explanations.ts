'use server';

/**
 * @fileOverview A flow for generating human-readable explanations of insights derived from analytics data.
 *
 * - generateInsightExplanation - A function that generates an explanation for the given insight.
 * - GenerateInsightExplanationInput - The input type for the generateInsightExplanation function.
 * - GenerateInsightExplanationOutput - The return type for the generateInsightExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInsightExplanationInputSchema = z.object({
  insight: z.string().describe('The insight to be explained.'),
  context: z.string().optional().describe('Contextual information to aid in explanation.'),
});
export type GenerateInsightExplanationInput = z.infer<
  typeof GenerateInsightExplanationInputSchema
>;

const GenerateInsightExplanationOutputSchema = z.object({
  explanation: z.string().describe('A human-readable explanation of the insight.'),
});
export type GenerateInsightExplanationOutput = z.infer<
  typeof GenerateInsightExplanationOutputSchema
>;

export async function generateInsightExplanation(
  input: GenerateInsightExplanationInput
): Promise<GenerateInsightExplanationOutput> {
  return generateInsightExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInsightExplanationPrompt',
  input: {schema: GenerateInsightExplanationInputSchema},
  output: {schema: GenerateInsightExplanationOutputSchema},
  prompt: `You are an expert data analyst tasked with explaining complex data insights in a clear and concise manner.

  Insight: {{{insight}}}

  Context: {{{context}}}

  Please provide a human-readable explanation of the insight, taking into account any provided context.
  `,
});

const generateInsightExplanationFlow = ai.defineFlow(
  {
    name: 'generateInsightExplanationFlow',
    inputSchema: GenerateInsightExplanationInputSchema,
    outputSchema: GenerateInsightExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
