'use server';

/**
 * @fileOverview Suggests reminder times based on the note's content.
 *
 * - suggestReminderTimes - A function that suggests reminder times.
 * - SuggestReminderTimesInput - The input type for the suggestReminderTimes function.
 * - SuggestReminderTimesOutput - The return type for the suggestReminderTimes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestReminderTimesInputSchema = z.object({
  noteContent: z.string().describe('The content of the note.'),
});
export type SuggestReminderTimesInput = z.infer<typeof SuggestReminderTimesInputSchema>;

const SuggestReminderTimesOutputSchema = z.object({
  suggestedTimes: z.array(
    z.string().describe('Suggested reminder times in ISO format.')
  ).describe('An array of suggested reminder times.'),
});
export type SuggestReminderTimesOutput = z.infer<typeof SuggestReminderTimesOutputSchema>;

export async function suggestReminderTimes(input: SuggestReminderTimesInput): Promise<SuggestReminderTimesOutput> {
  return suggestReminderTimesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestReminderTimesPrompt',
  input: {schema: SuggestReminderTimesInputSchema},
  output: {schema: SuggestReminderTimesOutputSchema},
  prompt: `Given the following note content, suggest three possible reminder times in ISO format. Consider the content and suggest times that would be most appropriate for a reminder.

Note Content: {{{noteContent}}}

Output the reminder times as a JSON array of strings.`,
});

const suggestReminderTimesFlow = ai.defineFlow(
  {
    name: 'suggestReminderTimesFlow',
    inputSchema: SuggestReminderTimesInputSchema,
    outputSchema: SuggestReminderTimesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
