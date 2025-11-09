'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { suggestReminderTimes } from '@/ai/flows/smart-reminder-suggestions';
import { notes } from '@/lib/data';
import type { Note } from '@/lib/types';

// Simulate API latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function saveNote(noteData: Omit<Note, 'id' | 'createdAt'> & { id?: string }): Promise<Note> {
  await delay(500);
  if (noteData.id) {
    const index = notes.findIndex(n => n.id === noteData.id);
    if (index !== -1) {
      notes[index] = { ...notes[index], ...noteData, id: noteData.id };
      revalidatePath('/');
      return notes[index];
    }
  }

  const newNote: Note = {
    ...noteData,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  notes.push(newNote);
  revalidatePath('/');
  return newNote;
}

export async function deleteNote(id: string): Promise<void> {
  await delay(500);
  const noteIndex = notes.findIndex(note => note.id === id);
  if (noteIndex > -1) {
    notes.splice(noteIndex, 1);
  }
  revalidatePath('/');
}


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
