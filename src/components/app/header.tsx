'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { NoteForm } from '@/components/notes/form';
import type { Category } from '@/lib/types';

export function AppHeader({ currentCategory }: { currentCategory: Category }) {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-lg font-bold md:text-xl">{currentCategory.name}</h1>
      <div className="ml-auto">
        <NoteForm />
      </div>
    </header>
  );
}
