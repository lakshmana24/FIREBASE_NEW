'use server';

import { farmingChatbot } from '@/ai/flows/chatbot';
import type { FarmingChatbotInput, FarmingChatbotOutput } from '@/ai/flows/chatbot';

export async function handleChat(
  input: FarmingChatbotInput
): Promise<{ data?: FarmingChatbotOutput; error?: string }> {
  if (!input.message) {
      return { error: 'Message cannot be empty.' };
  }
  
  try {
    const result = await farmingChatbot(input);
    return { data: result };
  } catch (e) {
    console.error(e);
    let errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    if (errorMessage.includes('NOT_FOUND') || errorMessage.includes('Model not found')) {
        errorMessage = 'Chatbot failed: The AI model could not be accessed. Please ensure your GOOGLE_GENAI_API_KEY is configured correctly in the .env file and that the "Generative AI API" is enabled for your project in the Google Cloud Console.';
    } else {
        errorMessage = `Chatbot failed: ${errorMessage}`;
    }
    return { error: errorMessage };
  }
}
