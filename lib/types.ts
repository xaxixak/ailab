export type Category =
  | 'chat'
  | 'code'
  | 'writing'
  | 'image'
  | 'analysis'
  | 'other';

export interface Prompt {
  id: string;
  title: string;
  content: string;
  category: Category;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}
