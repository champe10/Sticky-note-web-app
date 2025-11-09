import { Note, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All Notes', icon: 'Home' },
  { id: 'work', name: 'Work', icon: 'Briefcase' },
  { id: 'personal', name: 'Personal', icon: 'User' },
  { id: 'ideas', name: 'Ideas', icon: 'Lightbulb' },
  { id: 'reminders', name: 'Reminders', icon: 'Bell' },
];

export let notes: Note[] = [
  {
    id: '1',
    title: 'Project Proposal',
    content: 'Draft the project proposal for the new client. Include timeline, budget, and key deliverables.',
    category: 'work',
    tags: ['proposal', 'client'],
    reminder: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Grocery List',
    content: '- Milk\n- Bread\n- Eggs\n- Cheese\n- Avocados',
    category: 'personal',
    tags: ['shopping'],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    title: 'App Idea: Pet-Sitter Network',
    content: 'A social network to connect pet owners with trusted local pet sitters. Features: profiles, reviews, booking system.',
    category: 'ideas',
    tags: ['startup', 'mobile-app'],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
    {
    id: '4',
    title: 'Call Mom',
    content: 'Remember to call Mom for her birthday on Sunday!',
    category: 'personal',
    tags: ['family', 'birthday'],
    reminder: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Simulate API latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getNotes(): Promise<Note[]> {
  await delay(100);
  return notes.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getNote(id: string): Promise<Note | undefined> {
  await delay(100);
  return notes.find(note => note.id === id);
}

export async function getCategories(): Promise<Category[]> {
  await delay(50);
  return CATEGORIES;
}
