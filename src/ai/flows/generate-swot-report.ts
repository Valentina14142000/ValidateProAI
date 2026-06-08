'use server';
/**
 * @fileOverview A Genkit flow for generating a SWOT report for a business idea.
 *
 * - generateSwotReport - A function that handles the generation of a SWOT report.
 * - GenerateSwotReportInput - The input type for the generateSwotReport function.
 * - GenerateSwotReportOutput - The return type for the generateSwotReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSwotReportInputSchema = z.object({
  businessIdea: z.string().describe('The business idea to generate a SWOT report for.'),
  targetMarket: z.string().describe('The target market for the business idea.'),
});
export type GenerateSwotReportInput = z.infer<typeof GenerateSwotReportInputSchema>;

const GenerateSwotReportOutputSchema = z.object({
  strengths: z.array(z.string()).describe('Internal positive attributes of the business idea.'),
  weaknesses: z.array(z.string()).describe('Internal negative attributes of the business idea.'),
  opportunities: z.array(z.string()).describe('External factors that the business idea could exploit.'),
  threats: z.array(z.string()).describe('External factors that could pose a risk to the business idea.'),
});
export type GenerateSwotReportOutput = z.infer<typeof GenerateSwotReportOutputSchema>;

export async function generateSwotReport(input: GenerateSwotReportInput): Promise<GenerateSwotReportOutput> {
  return generateSwotReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSwotReportPrompt',
  input: {schema: GenerateSwotReportInputSchema},
  output: {schema: GenerateSwotReportOutputSchema},
  prompt: `You are an expert business analyst.

Your task is to generate a detailed SWOT (Strengths, Weaknesses, Opportunities, Threats) report for the given business idea, tailored to its target market.

Analyze the business idea comprehensively to identify both internal and external factors.

Business Idea: {{{businessIdea}}}
Target Market: {{{targetMarket}}}

Provide the report in the specified JSON format with arrays of bullet points for each section. Ensure each point is concise and impactful.`,
});

const generateSwotReportFlow = ai.defineFlow(
  {
    name: 'generateSwotReportFlow',
    inputSchema: GenerateSwotReportInputSchema,
    outputSchema: GenerateSwotReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
