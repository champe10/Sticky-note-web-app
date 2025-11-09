'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { NoteCard } from './card';
import type { Note } from '@/lib/types';

export function NoteList({ initialNotes }: { initialNotes: Note[] }) {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const categoryFilter = searchParams.get('category') || 'all';

  const filteredNotes = React.useMemo(() => {
    return initialNotes.filter((note) => {
      const searchMatch =
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const categoryMatch =
        categoryFilter === 'all' ||
        note.category === categoryFilter ||
        (categoryFilter === 'reminders' && !!note.reminder);

      return searchMatch && categoryMatch;
    });
  }, [initialNotes, searchQuery, categoryFilter]);

  if (filteredNotes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="text-5xl mb-4">📝</div>
        <h2 className="text-2xl font-bold">No notes found</h2>
        <p className="text-muted-foreground">
          {initialNotes.length > 0 ? "Try adjusting your search or filter." : "Create your first note to get started!"}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {filteredNotes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  );
}
