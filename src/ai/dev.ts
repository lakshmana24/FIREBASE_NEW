import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-market-trends.ts';
import '@/ai/flows/recommend-agricultural-schemes.ts';
import '@/ai/flows/diagnose-crop-disease.ts';
import '@/ai/flows/chatbot.ts';
import '@/ai/flows/generate-audio-narration.ts';
import '@/ai/flows/get-weather-forecast.ts';
