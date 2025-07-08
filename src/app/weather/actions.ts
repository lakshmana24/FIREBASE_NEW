'use server';

import { getWeatherForecast } from '@/ai/flows/get-weather-forecast';
import type { GetWeatherForecastOutput } from '@/ai/flows/get-weather-forecast';

export async function handleGetWeather(
  prevState: any,
  formData: FormData
): Promise<{ data?: GetWeatherForecastOutput; error?: string } | null> {
  const location = formData.get('location') as string;

  if (!location) {
    return { error: 'Please enter a location.' };
  }

  try {
    const result = await getWeatherForecast({ location });
    return { data: result };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Failed to get weather: ${errorMessage}` };
  }
}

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
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Failed to get weather: ${errorMessage}` };
  }
}
