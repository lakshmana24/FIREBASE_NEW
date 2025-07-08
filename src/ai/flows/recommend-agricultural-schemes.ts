'use server';

/**
 * @fileOverview Recommends relevant agricultural schemes based on a farmer's profile and location.
 *
 * - recommendAgriculturalSchemes - A function that recommends agricultural schemes.
 * - RecommendAgriculturalSchemesInput - The input type for the recommendAgriculturalSchemes function.
 * - RecommendAgriculturalSchemesOutput - The return type for the recommendAgriculturalSchemes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendAgriculturalSchemesInputSchema = z.object({
  farmerProfile: z
    .string()
    .describe('A detailed profile of the farmer, including their farm size, crops grown, income, and any specific needs or challenges.'),
  location: z.string().describe('The location of the farmer (e.g., city, state).'),
  webCrawledData: z
    .string()
    .describe('Web crawled data containing information about various agricultural schemes.'),
});
export type RecommendAgriculturalSchemesInput = z.infer<
  typeof RecommendAgriculturalSchemesInputSchema
>;

const RecommendAgriculturalSchemesOutputSchema = z.object({
  recommendedSchemes: z
    .array(z.string())
    .describe('A list of agricultural schemes relevant to the farmer.'),
  reasoning: z
    .string()
    .describe(
      'Explanation of why each scheme is recommended based on the farmer profile and location.'
    ),
});
export type RecommendAgriculturalSchemesOutput = z.infer<
  typeof RecommendAgriculturalSchemesOutputSchema
>;

export async function recommendAgriculturalSchemes(
  input: RecommendAgriculturalSchemesInput
): Promise<RecommendAgriculturalSchemesOutput> {
  return recommendAgriculturalSchemesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendAgriculturalSchemesPrompt',
  input: {schema: RecommendAgriculturalSchemesInputSchema},
  output: {schema: RecommendAgriculturalSchemesOutputSchema},
  prompt: `You are an AI assistant specializing in recommending agricultural schemes to farmers.

  Given the following information about a farmer and available agricultural schemes, recommend the most relevant schemes and explain why each scheme is a good fit for the farmer.

  Farmer Profile: {{{farmerProfile}}}
  Location: {{{location}}}
  Agricultural Schemes Data: {{{webCrawledData}}}

  Format your response as a list of recommended schemes, followed by a detailed explanation of why each scheme is suitable for the farmer based on their profile and location.`,
});

const recommendAgriculturalSchemesFlow = ai.defineFlow(
  {
    name: 'recommendAgriculturalSchemesFlow',
    inputSchema: RecommendAgriculturalSchemesInputSchema,
    outputSchema: RecommendAgriculturalSchemesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('The AI model failed to return valid recommendations. Please try again.');
    }
    return output;
  }
);
