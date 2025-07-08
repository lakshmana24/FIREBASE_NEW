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
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Failed to find schemes: ${errorMessage}` };
  }
}
