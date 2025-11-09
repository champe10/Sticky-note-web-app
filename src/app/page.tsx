import { getNotes, getCategories } from "@/lib/data";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app/sidebar";
import { AppHeader } from "@/components/app/header";
import { NoteList } from "@/components/notes/list";

export default async function HomePage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const notes = await getNotes();
  const categories = await getCategories();
  const categoryId = searchParams?.category as string | undefined;

  const currentCategory = categories.find((c) => c.id === categoryId) ?? categories[0];

  return (
    <SidebarProvider>
      <Sidebar>
        <AppSidebar categories={categories} />
      </Sidebar>
      <SidebarInset className="flex flex-col h-screen overflow-hidden">
        <AppHeader currentCategory={currentCategory} />
        <main className="flex-1 overflow-y-hidden">
          <NoteList initialNotes={notes} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
