'use server';
/**
 * @fileOverview A Genkit flow for generating a comprehensive competitor analysis.
 *
 * - generateCompetitorAnalysis - A function that handles the competitor analysis process.
 * - GenerateCompetitorAnalysisInput - The input type for the generateCompetitorAnalysis function.
 * - GenerateCompetitorAnalysisOutput - The return type for the generateCompetitorAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCompetitorAnalysisInputSchema = z.object({
  businessIdea: z.string().describe('A detailed description of the business idea.'),
  targetMarket: z
    .string()
    .describe('A description of the target market for the business idea.'),
});
export type GenerateCompetitorAnalysisInput = z.infer<
  typeof GenerateCompetitorAnalysisInputSchema
>;

const CompetitorSchema = z.object({
  name: z.string().describe('The name of the competitor.'),
  description: z
    .string()
    .describe('A brief description of the competitor and their offerings.'),
  strengths: z.array(z.string()).describe('List of key strengths of this competitor.'),
  weaknesses: z.array(z.string()).describe('List of key weaknesses of this competitor.'),
  usp: z.string().describe('The Unique Selling Proposition (USP) of this competitor.'),
  pricingStrategy: z.string().describe('The general pricing strategy of this competitor.'),
});

const GenerateCompetitorAnalysisOutputSchema = z.object({
  summary: z.string().describe('A high-level summary of the competitor landscape.'),
  keyCompetitors: z
    .array(CompetitorSchema)
    .describe('A list of identified key competitors.'),
  marketOpportunities: z
    .array(z.string())
    .describe(
      'Potential opportunities for the new business to enter or differentiate within the market.'
    ),
  marketChallenges: z
    .array(z.string())
    .describe('Potential challenges or barriers to entry for the new business.'),
});
export type GenerateCompetitorAnalysisOutput = z.infer<
  typeof GenerateCompetitorAnalysisOutputSchema
>;

export async function generateCompetitorAnalysis(
  input: GenerateCompetitorAnalysisInput
): Promise<GenerateCompetitorAnalysisOutput> {
  return generateCompetitorAnalysisFlow(input);
}

const competitorAnalysisPrompt = ai.definePrompt({
  name: 'competitorAnalysisPrompt',
  input: {schema: GenerateCompetitorAnalysisInputSchema},
  output: {schema: GenerateCompetitorAnalysisOutputSchema},
  prompt: `You are an AI expert in market analysis and business strategy.
Your task is to generate a comprehensive competitor analysis based on the provided business idea and target market.

Business Idea: {{{businessIdea}}}
Target Market: {{{targetMarket}}}

Analyze the existing market to identify key competitors, their offerings, strengths, weaknesses, unique selling propositions, and pricing strategies. Also, identify potential market opportunities and challenges for the new business idea.

Ensure the output is a well-structured JSON object conforming to the specified output schema.
`,
});

const generateCompetitorAnalysisFlow = ai.defineFlow(
  {
    name: 'generateCompetitorAnalysisFlow',
    inputSchema: GenerateCompetitorAnalysisInputSchema,
    outputSchema: GenerateCompetitorAnalysisOutputSchema,
  },
  async input => {
    const {output} = await competitorAnalysisPrompt(input);
    return output!;
  }
);
