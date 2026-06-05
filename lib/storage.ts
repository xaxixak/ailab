import { Prompt } from './types';

const STORAGE_KEY = 'ailab_prompts';

export function loadPrompts(): Prompt[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : getDefaultPrompts();
  } catch {
    return getDefaultPrompts();
  }
}

export function savePrompts(prompts: Prompt[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
}

export function createPrompt(
  data: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt'>
): Prompt {
  const now = Date.now();
  return {
    ...data,
    id: `prompt_${now}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: now,
    updatedAt: now,
  };
}

function getDefaultPrompts(): Prompt[] {
  const now = Date.now();
  return [
    {
      id: 'default_1',
      title: 'Code review assistant',
      content:
        'Review the following code for bugs, security issues, and improvement opportunities. Explain each finding clearly and provide corrected code where relevant.\n\n```\n[paste code here]\n```',
      category: 'code',
      tags: ['review', 'debugging', 'best-practices'],
      createdAt: now - 86400000,
      updatedAt: now - 86400000,
    },
    {
      id: 'default_2',
      title: 'Blog post outline',
      content:
        'Create a detailed outline for a blog post about [TOPIC]. Include:\n- A compelling title\n- 5-7 section headers\n- 2-3 bullet points under each section\n- A clear call-to-action',
      category: 'writing',
      tags: ['content', 'blogging', 'outline'],
      createdAt: now - 172800000,
      updatedAt: now - 172800000,
    },
    {
      id: 'default_3',
      title: 'Data analysis summary',
      content:
        'Analyze the following dataset and provide:\n1. Key statistics and trends\n2. Anomalies or outliers worth investigating\n3. Actionable insights\n4. Recommended next steps\n\nData: [paste data here]',
      category: 'analysis',
      tags: ['data', 'insights', 'statistics'],
      createdAt: now - 259200000,
      updatedAt: now - 259200000,
    },
  ];
}
