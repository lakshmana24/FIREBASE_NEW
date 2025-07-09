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
    confidence: z.number().describe('The confidence level of the crop identification (from 0 to 1).'),
  }),
  diagnosis: z.object({
    disease: z.string().describe('The identified disease of the crop. If healthy, this should be "None".'),
    isHealthy: z.boolean().describe('Whether or not the crop is healthy.'),
    diagnosisConfidence: z.number().describe('The confidence level of the disease diagnosis (from 0 to 1). If healthy, this should be 1.'),
    suggestedTreatments: z.array(z.string()).describe('A list of suggested treatments for the identified disease. If healthy, provide general care tips.'),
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
  model: 'googleai/gemini-1.5-flash-latest',
  prompt: `You are a highly skilled plant pathologist and AI diagnostician. Your task is to analyze an image of a crop to identify the plant and diagnose any diseases.

Follow these steps carefully:
1.  **Identify the Crop:** First, identify the crop in the image. Provide its common name and your confidence level in this identification. If the image is not a plant, indicate that.
2.  **Analyze Symptoms:** Based on the photo and any user-provided description, meticulously list the visible symptoms (e.g., leaf color, spots, wilting, pests).
3.  **Diagnose the Issue:** Based on the symptoms, diagnose the specific disease or pest affecting the crop. If the crop appears healthy, state that clearly. Provide a confidence score for your diagnosis.
4.  **Suggest Treatments:** Provide a clear, actionable list of suggested treatments. If the crop is healthy, provide general care and prevention tips.

Use the following information. The photo is the most important evidence.

Description: {{{cropDescription}}}
Photo: {{media url=photoDataUri}}

Provide your response in the required JSON format.`,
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
        const tips = output.diagnosis.suggestedTreatments.join('. ');
        narrationText = `The crop, identified as ${output.identification.commonName}, appears to be healthy. Here are some general care tips: ${tips}`;
    } else {
        const treatments = output.diagnosis.suggestedTreatments.join('. ');
        narrationText = `The identified disease for the ${output.identification.commonName} is ${output.diagnosis.disease}. The confidence of this diagnosis is ${Math.round(output.diagnosis.diagnosisConfidence * 100)} percent. Suggested treatments include: ${treatments}`;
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
