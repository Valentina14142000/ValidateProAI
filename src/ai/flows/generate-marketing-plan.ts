'use server';
/**
 * @fileOverview A Genkit flow for generating a foundational marketing plan.
 *
 * - generateMarketingPlan - A function that generates a marketing plan based on a business idea and target market.
 * - GenerateMarketingPlanInput - The input type for the generateMarketingPlan function.
 * - GenerateMarketingPlanOutput - The return type for the generateMarketingPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateMarketingPlanInputSchema = z.object({
  businessIdea: z.string().describe('The business idea for which to generate a marketing plan.'),
  targetMarket: z.string().describe('The target market for the business idea.'),
});
export type GenerateMarketingPlanInput = z.infer<typeof GenerateMarketingPlanInputSchema>;

const GenerateMarketingPlanOutputSchema = z.object({
  executiveSummary: z.string().describe('A concise executive summary of the marketing plan.'),
  targetChannels: z.array(z.string()).describe('A list of recommended marketing channels.'),
  marketingStrategies: z.array(z.string()).describe('A list of actionable marketing strategies for the business idea.'),
});
export type GenerateMarketingPlanOutput = z.infer<typeof GenerateMarketingPlanOutputSchema>;

export async function generateMarketingPlan(input: GenerateMarketingPlanInput): Promise<GenerateMarketingPlanOutput> {
  return generateMarketingPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketingPlanPrompt',
  input: { schema: GenerateMarketingPlanInputSchema },
  output: { schema: GenerateMarketingPlanOutputSchema },
  prompt: `You are an expert marketing strategist specializing in startup and SaaS businesses.

Generate a foundational marketing plan for the following business idea and target market. Focus on identifying key target channels and actionable strategies.

Business Idea: {{{businessIdea}}}
Target Market: {{{targetMarket}}}

Provide an executive summary, a list of target marketing channels, and a list of specific marketing strategies.`, 
});

const generateMarketingPlanFlow = ai.defineFlow(
  {
    name: 'generateMarketingPlanFlow',
    inputSchema: GenerateMarketingPlanInputSchema,
    outputSchema: GenerateMarketingPlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
