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
  if (!description) {
    return { error: 'Please provide a description.' };
  }

  try {
    const buffer = await imageFile.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    const mimeType = imageFile.type;
    const photoDataUri = `data:${mimeType};base64,${base64}`;

    const result = await diagnoseCropDisease({
      photoDataUri: photoDataUri,
      cropDescription: description,
    });
    
    return { data: result };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Diagnosis failed: ${errorMessage}` };
  }
}
