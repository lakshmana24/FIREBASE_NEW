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

// Mock weather data based on location
const mockWeatherData: any = {
  delhi: {
    current: {temp: 42, condition: 'Scorching Sun'},
    forecast: [
      {day: 'Tue', temp: 43, condition: 'Sunny'},
      {day: 'Wed', temp: 44, condition: 'Sunny'},
      {day: 'Thu', temp: 41, condition: 'Sunny'},
      {day: 'Fri', temp: 42, condition: 'Sunny'},
      {day: 'Sat', temp: 43, condition: 'Sunny'},
    ],
  },
  mumbai: {
    current: {temp: 28, condition: 'Heavy Rain'},
    forecast: [
      {day: 'Tue', temp: 27, condition: 'Rainy'},
      {day: 'Wed', temp: 29, condition: 'Rainy'},
      {day: 'Thu', temp: 28, condition: 'Thunderstorms'},
      {day: 'Fri', temp: 27, condition: 'Rainy'},
      {day: 'Sat', temp: 29, condition: 'Cloudy'},
    ],
  },
  default: {
    current: {temp: 28, condition: 'Sunny with light clouds'},
    forecast: [
      {day: 'Tue', temp: 30, condition: 'Sunny'},
      {day: 'Wed', temp: 29, condition: 'Cloudy'},
      {day: 'Thu', temp: 25, condition: 'Rainy'},
      {day: 'Fri', temp: 27, condition: 'Cloudy'},
      {day: 'Sat', temp: 31, condition: 'Sunny'},
    ],
  },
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
      prompt: `Get the weather for ${queryLocation} and provide a short, helpful remedy for a farmer based on the current conditions.`,
      model: 'googleai/gemini-2.0-flash',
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
