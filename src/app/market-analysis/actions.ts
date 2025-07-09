'use server';

import { summarizeMarketTrends } from '@/ai/flows/summarize-market-trends';
import type { SummarizeMarketTrendsOutput } from '@/ai/flows/summarize-market-trends';
import { mockMarketData } from '@/lib/mock-data';

type Crop = keyof typeof mockMarketData;

export async function handleAnalyzeTrends(
  prevState: any,
  formData: FormData
): Promise<{ data?: SummarizeMarketTrendsOutput; crop?: string; error?: string } | null> {
  const crop = formData.get('crop') as Crop;

  if (!crop || !mockMarketData[crop]) {
    return { error: 'Please select a valid crop.' };
  }

  try {
    const marketData = mockMarketData[crop].stringified;
    const result = await summarizeMarketTrends({
      crop,
      marketData,
    });
    
    return { data: result, crop };
  } catch (e) {
    console.error(e);
    let errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    if (errorMessage.includes('NOT_FOUND') || errorMessage.includes('Model not found')) {
        errorMessage = 'Analysis failed: The AI model could not be accessed. Please ensure your GOOGLE_GENAI_API_KEY is configured correctly in the .env file and that the "Generative AI API" is enabled for your project in the Google Cloud Console.';
    } else {
        errorMessage = `Analysis failed: ${errorMessage}`;
    }
    return { error: errorMessage, crop };
  }
}
