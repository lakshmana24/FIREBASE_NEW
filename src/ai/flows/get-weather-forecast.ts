'use server';
/**
 * @fileOverview A weather forecasting AI agent.
 *
 * - getWeatherForecast - A function that handles weather forecasting.
 * - GetWeatherForecastInput - The input type for the function.
 * - GetWeatherForecastOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { format, addDays } from 'date-fns';

// Function to generate dynamic mock weather data
const getMockWeatherData = () => {
  const today = new Date();
  const generateForecast = (startTemp: number, conditions: string[]) => {
    return Array.from({ length: 5 }, (_, i) => ({
        day: format(addDays(today, i + 1), 'EEE'), // e.g., 'Tue'
        temp: startTemp + Math.floor(Math.random() * 5) - 2, // some variation
        condition: conditions[i % conditions.length],
    }));
  };

  return {
    delhi: {
      current: {temp: 42, condition: 'Scorching Sun'},
      forecast: generateForecast(43, ['Sunny', 'Sunny', 'Sunny', 'Sunny', 'Sunny']),
    },
    mumbai: {
      current: {temp: 28, condition: 'Heavy Rain'},
      forecast: generateForecast(28, ['Rainy', 'Rainy', 'Thunderstorms', 'Rainy', 'Cloudy']),
    },
    default: {
      current: {temp: 28, condition: 'Sunny with light clouds'},
      forecast: generateForecast(29, ['Sunny', 'Cloudy', 'Rainy', 'Cloudy', 'Sunny']),
    },
  };
};

const WeatherDataSchema = z.object({
  current: z.object({
    temp: z.number(),
    condition: z.string(),
  }),
  forecast: z.array(
    z.object({
      day: z.string(),
      temp: z.number(),
      condition: z.string(),
    })
  ),
});

const getWeather = ai.defineTool(
  {
    name: 'getWeather',
    description: 'Returns the weather forecast for a given location.',
    inputSchema: z
      .object({location: z.string().describe('The location to get the weather for.')}),
    outputSchema: WeatherDataSchema,
  },
  async ({location}) => {
    const mockWeatherData = getMockWeatherData();
    const key = location.toLowerCase().includes('delhi')
      ? 'delhi'
      : location.toLowerCase().includes('mumbai')
        ? 'mumbai'
        : 'default';
    return mockWeatherData[key];
  }
);

const GetWeatherForecastInputSchema = z.object({
  location: z
    .string()
    .describe('The location of the farmer (e.g., city, state).'),
});
export type GetWeatherForecastInput = z.infer<
  typeof GetWeatherForecastInputSchema
>;

const GetWeatherForecastOutputSchema = z.object({
  weather: WeatherDataSchema,
  remedy: z
    .string()
    .describe(
      'A helpful remedy or suggestion for the farmer based on the current weather.'
    ),
});
export type GetWeatherForecastOutput = z.infer<
  typeof GetWeatherForecastOutputSchema
>;

export async function getWeatherForecast(
  input: GetWeatherForecastInput
): Promise<GetWeatherForecastOutput> {
  return getWeatherForecastFlow(input);
}

const getWeatherForecastFlow = ai.defineFlow(
  {
    name: 'getWeatherForecastFlow',
    inputSchema: GetWeatherForecastInputSchema,
    outputSchema: GetWeatherForecastOutputSchema,
  },
  async ({location}) => {
    // The LLM gets confused by the literal string "Your Location".
    // If we get this, we'll use a concrete default so the tool can function.
    const queryLocation = location.toLowerCase().includes('your location') ? 'Delhi' : location;

    const {output} = await ai.generate({
      prompt: `Get the 5-day weather forecast for ${queryLocation} and provide a short, helpful remedy for a farmer based on the current conditions. Ensure the forecast response includes all 5 days provided by the tool.`,
      model: 'googleai/gemini-1.5-flash-latest',
      tools: [getWeather],
      output: {
        schema: GetWeatherForecastOutputSchema,
      },
    });

    if (!output) {
      throw new Error(
        'The AI model failed to return a valid weather forecast. Please try again.'
      );
    }

    return output;
  }
);
