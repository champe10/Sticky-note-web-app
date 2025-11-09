'use client';

import * as React from 'react';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { Bell, Trash2, Edit } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { NoteForm } from './form';
import type { Note } from '@/lib/types';
import { deleteNoteAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

export function NoteCard({ note }: { note: Note }) {
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();
  const rotation = React.useMemo(() => Math.random() * 4 - 2, []);

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteNoteAction(note.id);
      if (result?.message) {
        toast({
          title: 'Success',
          description: result.message,
        });
      }
    });
  };

  return (
    <Card
      className="flex h-full flex-col bg-note shadow-lg"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{note.title}</CardTitle>
        <CardDescription className="text-base">
          Created {formatDistanceToNow(parseISO(note.createdAt), { addSuffix: true })}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow whitespace-pre-wrap text-lg">
        {note.content}
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        <div className="flex flex-wrap gap-2">
          {note.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        {note.reminder && (
          <div className="flex items-center gap-2 text-base text-primary font-semibold">
            <Bell className="size-4" />
            <span>{formatDistanceToNow(parseISO(note.reminder), { addSuffix: true })}</span>
          </div>
        )}
        <div className="flex w-full items-center gap-2 pt-2">
          <NoteForm note={note}>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Edit className="size-4" />
              <span className="sr-only">Edit Note</span>
            </Button>
          </NoteForm>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 ml-auto">
                <Trash2 className="size-4 text-destructive" />
                <span className="sr-only">Delete Note</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete this note.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} disabled={isPending}>
                  {isPending ? 'Deleting...' : 'Delete'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardFooter>
    </Card>
  );
}
