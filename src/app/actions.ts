
'use server';

import { z } from 'zod';
import { saveNote, deleteNote } from '@/lib/data';
import { revalidatePath } from 'next/cache';
import { suggestReminderTimes } from '@/ai/flows/smart-reminder-suggestions';

const noteSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  category: z.string().min(1, 'Category is required'),
  tags: z.string().transform((val) => val.split(',').map(tag => tag.trim()).filter(Boolean)),
  reminder: z.string().nullable().optional(),
});

export async function saveNoteAction(formData: FormData) {
  const rawData = Object.fromEntries(formData.entries());
  const validation = noteSchema.safeParse(rawData);

  if (!validation.success) {
    return {
      errors: validation.error.flatten().fieldErrors,
      message: 'Failed to save note.',
    };
  }

  try {
    await saveNote(validation.data);
    revalidatePath('/');
    return { message: 'Note saved successfully.' };
  } catch (error) {
    return { message: 'Database error: Failed to save note.' };
  }
}

export async function deleteNoteAction(id: string) {
  try {
    await deleteNote(id);
    revalidatePath('/');
    return { message: 'Note deleted successfully.' };
  } catch (error) {
    return { message: 'Database error: Failed to delete note.' };
  }
}

export async function getSmartReminderSuggestionsAction(noteContent: string) {
  if (!noteContent) {
    return { suggestions: [], error: 'Note content is empty.' };
  }
  try {
    const result = await suggestReminderTimes({ noteContent });
    return { suggestions: result.suggestedTimes, error: null };
  } catch (error) {
    console.error('AI Error:', error);
    return { suggestions: [], error: 'Failed to get AI suggestions.' };
  }
}
