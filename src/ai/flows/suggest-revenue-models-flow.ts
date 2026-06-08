'use server';
/**
 * @fileOverview A Genkit flow that suggests suitable revenue models and pricing strategies.
 *
 * - suggestRevenueModels - A function that handles the revenue model and pricing strategy suggestion process.
 * - SuggestRevenueModelsInput - The input type for the suggestRevenueModels function.
 * - SuggestRevenueModelsOutput - The return type for the suggestRevenueModels function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRevenueModelsInputSchema = z.object({
  businessIdea: z.string().describe('A detailed description of the business idea.'),
  targetMarket: z.string().describe('A description of the target market.'),
});
export type SuggestRevenueModelsInput = z.infer<typeof SuggestRevenueModelsInputSchema>;

const SuggestRevenueModelsOutputSchema = z.object({
  revenueModels: z.array(z.object({
    name: z.string().describe('Name of the revenue model (e.g., Subscription, Freemium, Transaction-based).'),
    description: z.string().describe('Explanation of the model and how it applies to the business idea.'),
    pros: z.array(z.string()).describe('List of advantages of this revenue model.'),
    cons: z.array(z.string()).describe('List of disadvantages of this revenue model.'),
  })).describe('An array of suggested revenue models.'),
  pricingStrategies: z.array(z.object({
    name: z.string().describe('Name of the pricing strategy (e.g., Cost-plus pricing, Value-based pricing, Dynamic pricing).'),
    description: z.string().describe('Explanation of the strategy and how it applies to the business idea and target market.'),
    recommendation: z.string().describe('Why this pricing strategy is suitable for the given business idea and target market.'),
  })).describe('An array of suggested pricing strategies.'),
});
export type SuggestRevenueModelsOutput = z.infer<typeof SuggestRevenueModelsOutputSchema>;

const prompt = ai.definePrompt({
  name: 'suggestRevenueModelsPrompt',
  input: {schema: SuggestRevenueModelsInputSchema},
  output: {schema: SuggestRevenueModelsOutputSchema},
  prompt: `You are an expert financial strategist and business analyst specializing in startup validation.
Your task is to suggest suitable revenue models and pricing strategies for a given business idea and its target market.

Based on the following information:
Business Idea: {{{businessIdea}}}
Target Market: {{{targetMarket}}}

Provide at least 3 distinct revenue model suggestions and at least 3 distinct pricing strategy suggestions. For each, include a name, description, and for revenue models, list pros and cons, and for pricing strategies, provide a clear recommendation based on the provided business idea and target market.

Ensure the output adheres strictly to the JSON schema provided.`,
});

const suggestRevenueModelsFlow = ai.defineFlow(
  {
    name: 'suggestRevenueModelsFlow',
    inputSchema: SuggestRevenueModelsInputSchema,
    outputSchema: SuggestRevenueModelsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error("Failed to generate revenue models and pricing strategies.");
    }
    return output;
  }
);

export async function suggestRevenueModels(input: SuggestRevenueModelsInput): Promise<SuggestRevenueModelsOutput> {
  return suggestRevenueModelsFlow(input);
}
