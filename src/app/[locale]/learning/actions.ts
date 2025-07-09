'use server';

import { generateAudioNarration } from '@/ai/flows/generate-audio-narration';
import type { GenerateAudioNarrationOutput } from '@/ai/flows/generate-audio-narration';

export async function handleGenerateAudio(
  text: string
): Promise<{ data?: GenerateAudioNarrationOutput; error?: string }> {
  if (!text) {
    return { error: 'Text cannot be empty.' };
  }
  
  try {
    const result = await generateAudioNarration(text);
    return { data: result };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Audio generation failed: ${errorMessage}` };
  }
}
