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
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Analysis failed: ${errorMessage}`, crop };
  }
}
