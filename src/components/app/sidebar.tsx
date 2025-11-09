
'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, Plus } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInput,
  SidebarGroup,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/icons';
import type { Category } from '@/lib/types';
import { useDebouncedCallback } from 'use-debounce';

export function AppSidebar({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const currentCategory = searchParams.get('category') || 'all';

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('q', term);
    } else {
      params.delete('q');
    }
    replace(`${pathname}?${params.toString()}`);
  }, 300);

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo className="size-6 text-primary" />
          <span className="text-lg font-bold">RecallEase</span>
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <SidebarInput
            placeholder="Search notes..."
            className="pl-8"
            onChange={(e) => handleSearch(e.target.value)}
            defaultValue={searchParams.get('q')?.toString()}
          />
        </div>
      </SidebarHeader>

      <SidebarGroup className="flex-1">
        <SidebarMenu>
          {categories.map((category) => {
            if (category.id === 'all') return null;
            const Icon = (LucideIcons as any)[category.icon] || LucideIcons.File;
            const href =
              category.id === 'all'
                ? '/'
                : `/?category=${category.id}`;

            return (
              <SidebarMenuItem key={category.id}>
                <Link href={href} className="w-full">
                  <SidebarMenuButton
                    isActive={currentCategory === category.id}
                    className="w-full"
                  >
                    <Icon className="size-4" />
                    <span>{category.name}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroup>
    </>
  );
}
