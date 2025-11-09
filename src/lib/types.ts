export type Category = {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type Note = {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  reminder?: string | null; // ISO string
  createdAt: string; // ISO string
};
