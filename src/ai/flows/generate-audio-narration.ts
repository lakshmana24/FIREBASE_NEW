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
import wav from 'wav';
import {googleAI} from '@genkit-ai/googleai';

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

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: Buffer[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const generateAudioNarrationFlow = ai.defineFlow(
  {
    name: 'generateAudioNarrationFlow',
    inputSchema: GenerateAudioNarrationInputSchema,
    outputSchema: GenerateAudioNarrationOutputSchema,
  },
  async query => {
    const {media} = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: query,
    });

    if (!media) {
      throw new Error('No audio media was returned from the model.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    const wavBase64 = await toWav(audioBuffer);

    return {
      audioDataUri: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);
