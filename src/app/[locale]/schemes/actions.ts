'use server';

import { recommendAgriculturalSchemes } from '@/ai/flows/recommend-agricultural-schemes';
import type { RecommendAgriculturalSchemesOutput } from '@/ai/flows/recommend-agricultural-schemes';
import { mockWebCrawledSchemes } from '@/lib/mock-data';

export async function handleFindSchemes(
  prevState: any,
  formData: FormData
): Promise<{ data?: RecommendAgriculturalSchemesOutput; error?: string } | null> {
  const farmerProfile = formData.get('profile') as string;
  const location = formData.get('location') as string;

  if (!farmerProfile || !location) {
    return { error: 'Please fill out all fields.' };
  }

  try {
    const result = await recommendAgriculturalSchemes({
      farmerProfile,
      location,
      webCrawledData: mockWebCrawledSchemes,
    });
    
    return { data: result };
  } catch (e) {
    console.error(e);
    let errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    if (errorMessage.includes('NOT_FOUND') || errorMessage.includes('Model not found')) {
        errorMessage = 'Failed to find schemes: The AI model could not be accessed. Please ensure your GOOGLE_GENAI_API_KEY is configured correctly in the .env file and that the "Generative AI API" is enabled for your project in the Google Cloud Console.';
    } else {
        errorMessage = `Failed to find schemes: ${errorMessage}`;
    }
    return { error: errorMessage };
  }
}
