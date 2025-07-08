'use server';
/**
 * @fileOverview A general purpose chatbot for farming questions.
 *
 * - farmingChatbot - A function that handles chatbot queries.
 * - FarmingChatbotInput - The input type for the farmingChatbot function.
 * - FarmingChatbotOutput - The return type for the farmingChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FarmingChatbotInputSchema = z.object({
  history: z.array(z.object({
      role: z.enum(['user', 'model']),
      content: z.array(z.object({ text: z.string() }))
  })).describe('The chat history.'),
  message: z.string().describe('The latest user message.'),
});
export type FarmingChatbotInput = z.infer<typeof FarmingChatbotInputSchema>;

const FarmingChatbotOutputSchema = z.object({
  reply: z.string().describe('The chatbot\'s reply.'),
});
export type FarmingChatbotOutput = z.infer<typeof FarmingChatbotOutputSchema>;

export async function farmingChatbot(input: FarmingChatbotInput): Promise<FarmingChatbotOutput> {
  return farmingChatbotFlow(input);
}

const farmingChatbotFlow = ai.defineFlow(
  {
    name: 'farmingChatbotFlow',
    inputSchema: FarmingChatbotInputSchema,
    outputSchema: FarmingChatbotOutputSchema,
  },
  async ({history, message}) => {
    
    const response = await ai.generate({
      prompt: message,
      history: [
          {role: 'user', content: [{text: "Hi! Who are you and what is your purpose?"}]},
          {role: 'model', content: [{text: `I am Kisan Dost, a friendly and knowledgeable AI assistant for farmers in India. My goal is to provide helpful, concise, and practical advice on a wide range of farming topics.

My knowledge includes:
- Crop management (planting, irrigation, pest control)
- Soil health
- Weather patterns and their impact on farming
- Government schemes for agriculture
- Market prices and trends
- Modern farming technologies

When a user asks a question, I provide a clear and actionable answer. If I don't know the answer, I'll say so honestly. I keep the conversation friendly and encouraging.`}]},
          ...history
      ],
    });

    return { reply: response.text };
  }
);
