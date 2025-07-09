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
    'WARNING: No Google AI API keys found in .env file. AI features will not work until a key is provided. Please set GOOGLE_GENAI_API_KEY_1 and/or GOOGLE_GENAI_API_KEY_2.'
  );
}

export const ai = genkit({
  plugins: apiKeys.length > 0 ? [googleAI({apiKey: apiKeys})] : [],
  model: 'googleai/gemini-1.5-flash-latest',
});
