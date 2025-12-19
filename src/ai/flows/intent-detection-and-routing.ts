'use server';

/**
 * @fileOverview This file defines the intent detection and routing flow.
 *
 * - detectIntentAndRoute - A function that detects the intent of a query and routes it to the appropriate agent(s).
 * - IntentDetectionAndRoutingInput - The input type for the detectIntentAndRoute function.
 * - IntentDetectionAndRoutingOutput - The return type for the detectIntentAndRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntentDetectionAndRoutingInputSchema = z.object({
  query: z.string().describe('The natural language query from the user.'),
  propertyId: z.string().optional().describe('Optional Google Analytics property ID.'),
});
export type IntentDetectionAndRoutingInput = z.infer<typeof IntentDetectionAndRoutingInputSchema>;

const IntentDetectionAndRoutingOutputSchema = z.object({
  routeToGa4: z.boolean().describe('Whether to route the query to the GA4 agent.'),
  routeToSeo: z.boolean().describe('Whether to route the query to the SEO agent.'),
  reasoning: z.string().describe('The reasoning behind the routing decision.'),
});
export type IntentDetectionAndRoutingOutput = z.infer<typeof IntentDetectionAndRoutingOutputSchema>;

export async function detectIntentAndRoute(input: IntentDetectionAndRoutingInput): Promise<IntentDetectionAndRoutingOutput> {
  return detectIntentAndRouteFlow(input);
}

const intentDetectionPrompt = ai.definePrompt({
  name: 'intentDetectionPrompt',
  input: {schema: IntentDetectionAndRoutingInputSchema},
  output: {schema: IntentDetectionAndRoutingOutputSchema},
  prompt: `You are an intent detection and routing expert. Your task is to analyze the user's query and determine whether it should be routed to the Google Analytics (GA4) agent, the SEO agent, or both. Also explain the decision in a human-readable way.

Consider these factors:
- If the query relates to website traffic, user behavior, or metrics, route it to the GA4 agent.
- If the query relates to SEO, website structure, or content, route it to the SEO agent.
- If the query requires information from both GA4 and SEO, route it to both agents.
- If the propertyId is not provided, do not route to GA4 agent.

User Query: {{{query}}}
Property ID (if provided): {{{propertyId}}}

Based on the above, determine the values for routeToGa4 and routeToSeo, and provide your reasoning.

Output in JSON format:
{
  "routeToGa4": boolean,
  "routeToSeo": boolean,
  "reasoning": string
}
`,
});

const detectIntentAndRouteFlow = ai.defineFlow(
  {
    name: 'detectIntentAndRouteFlow',
    inputSchema: IntentDetectionAndRoutingInputSchema,
    outputSchema: IntentDetectionAndRoutingOutputSchema,
  },
  async input => {
    const {output} = await intentDetectionPrompt(input);
    return output!;
  }
);
