import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import {config} from 'dotenv';
config();

const apiKeys = [
  process.env.GOOGLE_GENAI_API_KEY_1,
  process.env.GOOGLE_GENAI_API_KEY_2,
].filter((key): key is string => !!key);

if (apiKeys.length === 0) {
  console.warn(
    'No Google AI API keys found. Please set GOOGLE_GENAI_API_KEY_1 and/or GOOGLE_GENAI_API_KEY_2 in your .env file.'
  );
}

export const ai = genkit({
  plugins: [googleAI({apiKey: apiKeys.length > 0 ? apiKeys : undefined})],
  model: 'googleai/gemini-2.0-flash',
});
