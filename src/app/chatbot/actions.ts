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
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Chatbot failed: ${errorMessage}` };
  }
}
