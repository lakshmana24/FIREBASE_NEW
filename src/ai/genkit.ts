import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import {config} from 'dotenv';
config();

const apiKey = process.env.GOOGLE_GENAI_API_KEY;

if (!apiKey) {
  console.warn(
    'WARNING: No Google AI API key found in .env file. AI features will not work until a key is provided. Please set GOOGLE_GENAI_API_KEY.'
  );
}

export const ai = genkit({
  plugins: apiKey ? [googleAI({apiKey})] : [],
  model: 'googleai/gemini-pro',
});
