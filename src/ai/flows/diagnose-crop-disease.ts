// diagnose-crop-disease.ts
'use server';
/**
 * @fileOverview A crop disease diagnosis AI agent.
 *
 * - diagnoseCropDisease - A function that handles the crop disease diagnosis process.
 * - DiagnoseCropDiseaseInput - The input type for the diagnoseCropDisease function.
 * - DiagnoseCropDiseaseOutput - The return type for the diagnoseCropDisease function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import wav from 'wav';

const DiagnoseCropDiseaseInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
  cropDescription: z.string().describe('An optional description of the crop. Can be empty.'),
});
export type DiagnoseCropDiseaseInput = z.infer<typeof DiagnoseCropDiseaseInputSchema>;

const DiagnoseCropDiseaseOutputSchema = z.object({
  identification: z.object({
    isCrop: z.boolean().describe('Whether or not the input is a crop.'),
    commonName: z.string().describe('The name of the identified crop.'),
    confidence: z.number().describe('The confidence level of the crop identification.'),
  }),
  diagnosis: z.object({
    disease: z.string().describe('The identified disease of the crop, if any.'),
    isHealthy: z.boolean().describe('Whether or not the crop is healthy.'),
    suggestedTreatments: z.array(z.string()).describe('Suggested treatments for the identified disease.'),
  }),
  diagnosisAudioUri: z.string().optional().describe('An audio narration of the diagnosis and treatments as a data URI.'),
});
export type DiagnoseCropDiseaseOutput = z.infer<typeof DiagnoseCropDiseaseOutputSchema>;

export async function diagnoseCropDisease(input: DiagnoseCropDiseaseInput): Promise<DiagnoseCropDiseaseOutput> {
  return diagnoseCropDiseaseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'diagnoseCropDiseasePrompt',
  input: {schema: DiagnoseCropDiseaseInputSchema},
  output: {schema: DiagnoseCropDiseaseOutputSchema.omit({ diagnosisAudioUri: true })},
  prompt: `You are an expert plant pathologist specializing in diagnosing crop diseases.

You will use this information to diagnose the crop, and any issues it has. You will make a determination as to whether the crop is healthy or not, and what is wrong with it, and set the isHealthy output field appropriately. Provide a list of suggested treatments.

Use the following as the primary source of information about the crop. The photo is the most important piece of information. The description is optional context and may be empty.

Description: {{{cropDescription}}}
Photo: {{media url=photoDataUri}}`,
});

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

const diagnoseCropDiseaseFlow = ai.defineFlow(
  {
    name: 'diagnoseCropDiseaseFlow',
    inputSchema: DiagnoseCropDiseaseInputSchema,
    outputSchema: DiagnoseCropDiseaseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('The AI model failed to return a valid diagnosis. Please try again.');
    }

    let narrationText = '';
    if (output.diagnosis.isHealthy) {
        narrationText = `The crop, identified as ${output.identification.commonName}, appears to be healthy. No treatments are necessary.`;
    } else {
        const treatments = output.diagnosis.suggestedTreatments.join('. ');
        narrationText = `The identified disease for the ${output.identification.commonName} is ${output.diagnosis.disease}. Suggested treatments include: ${treatments}`;
    }
    
    let diagnosisAudioUri: string | undefined = undefined;

    if (narrationText) {
        try {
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
                prompt: narrationText,
            });

            if (media) {
                const audioBuffer = Buffer.from(
                    media.url.substring(media.url.indexOf(',') + 1),
                    'base64'
                );
                const wavBase64 = await toWav(audioBuffer);
                diagnosisAudioUri = 'data:audio/wav;base64,' + wavBase64;
            }
        } catch (audioError) {
            console.error("Failed to generate diagnosis audio:", audioError);
            // Don't block the response if audio fails, just return without it.
        }
    }

    return { ...output, diagnosisAudioUri };
  }
);
