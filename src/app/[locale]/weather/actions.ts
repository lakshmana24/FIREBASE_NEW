'use server';

import { getWeatherForecast } from '@/ai/flows/get-weather-forecast';
import type { GetWeatherForecastOutput } from '@/ai/flows/get-weather-forecast';

export async function getDashboardWeather(
  location: string
): Promise<{ data?: GetWeatherForecastOutput; error?: string }> {
  if (!location) {
    return { error: 'Location not provided.' };
  }
  try {
    const result = await getWeatherForecast({ location });
    return { data: result };
  } catch (e) {
    console.error(e);
    let errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    if (errorMessage.includes('NOT_FOUND') || errorMessage.includes('Model not found')) {
        errorMessage = 'Failed to get weather: The AI model could not be accessed. Please ensure your GOOGLE_GENAI_API_KEY is configured correctly in the .env file and that the "Generative AI API" is enabled for your project in the Google Cloud Console.';
    } else {
        errorMessage = `Failed to get weather: ${errorMessage}`;
    }
    return { error: errorMessage };
  }
}
