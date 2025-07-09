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
});
export type DiagnoseCropDiseaseOutput = z.infer<typeof DiagnoseCropDiseaseOutputSchema>;

export async function diagnoseCropDisease(input: DiagnoseCropDiseaseInput): Promise<DiagnoseCropDiseaseOutput> {
  return diagnoseCropDiseaseFlow(input);
}

const diagnoseCropDiseasePrompt = ai.definePrompt({
    name: 'diagnoseCropDiseasePrompt',
    input: { schema: DiagnoseCropDiseaseInputSchema },
    output: { schema: DiagnoseCropDiseaseOutputSchema },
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


const diagnoseCropDiseaseFlow = ai.defineFlow(
  {
    name: 'diagnoseCropDiseaseFlow',
    inputSchema: DiagnoseCropDiseaseInputSchema,
    outputSchema: DiagnoseCropDiseaseOutputSchema,
  },
  async (input) => {
    const { output } = await diagnoseCropDiseasePrompt(input);

    if (!output) {
      throw new Error(
        'The AI model failed to return a valid diagnosis. Please try again.'
      );
    }
    return output;
  }
);
