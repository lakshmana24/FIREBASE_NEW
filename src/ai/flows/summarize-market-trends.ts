'use server';

/**
 * @fileOverview Summarizes market trends for a given crop.
 *
 * - summarizeMarketTrends - A function that summarizes market trends for a given crop.
 * - SummarizeMarketTrendsInput - The input type for the summarizeMarketTrends function.
 * - SummarizeMarketTrendsOutput - The return type for the summarizeMarketTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeMarketTrendsInputSchema = z.object({
  crop: z.string().describe('The crop to analyze market trends for.'),
  marketData: z.string().describe('Real-time market data for the crop.'),
});
export type SummarizeMarketTrendsInput = z.infer<typeof SummarizeMarketTrendsInputSchema>;

const SummarizeMarketTrendsOutputSchema = z.object({
  trendSummary: z.string().describe('A summary of the market trends for the crop.'),
});
export type SummarizeMarketTrendsOutput = z.infer<typeof SummarizeMarketTrendsOutputSchema>;

export async function summarizeMarketTrends(input: SummarizeMarketTrendsInput): Promise<SummarizeMarketTrendsOutput> {
  return summarizeMarketTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeMarketTrendsPrompt',
  input: {schema: SummarizeMarketTrendsInputSchema},
  output: {schema: SummarizeMarketTrendsOutputSchema},
  prompt: `You are an expert agricultural market analyst.

You will analyze the provided market data for a specific crop and provide a concise summary of the current trends.

Crop: {{{crop}}}
Market Data: {{{marketData}}}

Summary:`,
});

const summarizeMarketTrendsFlow = ai.defineFlow(
  {
    name: 'summarizeMarketTrendsFlow',
    inputSchema: SummarizeMarketTrendsInputSchema,
    outputSchema: SummarizeMarketTrendsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('The AI model failed to return a valid market summary. Please try again.');
    }
    return output;
  }
);
