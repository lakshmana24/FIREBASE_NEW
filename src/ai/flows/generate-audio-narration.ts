'use server';
/**
 * @fileOverview A flow to generate audio narration from text.
 *
 * - generateAudioNarration - A function that handles text-to-speech conversion.
 * - GenerateAudioNarrationInput - The input type for the function.
 * - GenerateAudioNarrationOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAudioNarrationInputSchema = z.string();
export type GenerateAudioNarrationInput = z.infer<
  typeof GenerateAudioNarrationInputSchema
>;

const GenerateAudioNarrationOutputSchema = z.object({
  audioDataUri: z.string().describe('The generated audio as a data URI.'),
});
export type GenerateAudioNarrationOutput = z.infer<
  typeof GenerateAudioNarrationOutputSchema
>;

export async function generateAudioNarration(
  input: GenerateAudioNarrationInput
): Promise<GenerateAudioNarrationOutput> {
  return generateAudioNarrationFlow(input);
}

const generateAudioNarrationFlow = ai.defineFlow(
  {
    name: 'generateAudioNarrationFlow',
    inputSchema: GenerateAudioNarrationInputSchema,
    outputSchema: GenerateAudioNarrationOutputSchema,
  },
  async query => {
    // This feature is temporarily disabled due to model availability issues.
    throw new Error(
      'Audio generation feature is temporarily unavailable. Please try again later.'
    );
  }
);
