'use server';

import { diagnoseCropDisease } from '@/ai/flows/diagnose-crop-disease';
import type { DiagnoseCropDiseaseOutput } from '@/ai/flows/diagnose-crop-disease';

export async function handleDiagnoseCrop(
  prevState: any,
  formData: FormData
): Promise<{ data?: DiagnoseCropDiseaseOutput; error?: string } | null> {
  const imageFile = formData.get('image') as File;
  const description = formData.get('description') as string;

  if (!imageFile || imageFile.size === 0) {
    return { error: 'Please upload an image of the crop.' };
  }

  try {
    const buffer = await imageFile.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    const mimeType = imageFile.type;
    const photoDataUri = `data:${mimeType};base64,${base64}`;

    const result = await diagnoseCropDisease({
      photoDataUri: photoDataUri,
      cropDescription: description || '', // Pass empty string if null
    });
    
    return { data: result };
  } catch (e) {
    console.error(e);
    let errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    if (errorMessage.includes('NOT_FOUND') || errorMessage.includes('Model not found')) {
        errorMessage = 'Diagnosis failed: The AI model could not be accessed. Please ensure your GOOGLE_GENAI_API_KEY is configured correctly in the .env file and that the "Generative AI API" is enabled for your project in the Google Cloud Console.';
    } else {
        errorMessage = `Diagnosis failed: ${errorMessage}`;
    }
    return { error: errorMessage };
  }
}
