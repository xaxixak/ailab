'use client';

import { useState, useEffect, useMemo } from 'react';
import { Prompt, Category } from '@/lib/types';
import { loadPrompts, savePrompts, createPrompt } from '@/lib/storage';
import PromptCard from './components/PromptCard';
import PromptForm from './components/PromptForm';

const CATEGORIES: { value: Category | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'chat', label: 'Chat' },
  { value: 'code', label: 'Code' },
  { value: 'writing', label: 'Writing' },
  { value: 'image', label: 'Image' },
  { value: 'analysis', label: 'Analysis' },
  { value: 'other', label: 'Other' },
];

export default function Home() {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [showForm, setShowForm] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setPrompts(loadPrompts());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) savePrompts(prompts);
  }, [prompts, mounted]);

  const filtered = useMemo(() => {
    return prompts.filter((p) => {
      const matchesCategory = category === 'all' || p.category === category;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [prompts, search, category]);

  function handleSave(data: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt'>) {
    if (editingPrompt) {
      setPrompts((prev) =>
        prev.map((p) =>
          p.id === editingPrompt.id
            ? { ...p, ...data, updatedAt: Date.now() }
            : p
        )
      );
    } else {
      setPrompts((prev) => [createPrompt(data), ...prev]);
    }
    setShowForm(false);
    setEditingPrompt(null);
  }

  function handleDelete(id: string) {
    setPrompts((prev) => prev.filter((p) => p.id !== id));
  }

  function handleEdit(prompt: Prompt) {
    setEditingPrompt(prompt);
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
    setEditingPrompt(null);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <header className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">A</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Ailab</h1>
          </div>
          <button
            onClick={() => {
              setEditingPrompt(null);
              setShowForm(true);
            }}
            className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            + New prompt
          </button>
        </div>
        <p className="text-gray-500 text-sm ml-11">
          Save, organize, and reuse your best AI prompts
        </p>
      </header>

      {showForm && (
        <div className="mb-6">
          <PromptForm
            initial={editingPrompt ?? undefined}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search prompts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
        />
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setCategory(c.value)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                category === c.value
                  ? 'bg-sky-500 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-sky-300'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {!mounted ? null : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">✨</p>
          <p className="font-medium">No prompts found</p>
          <p className="text-sm mt-1">
            {prompts.length === 0
              ? 'Add your first prompt to get started'
              : 'Try a different search or category'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((prompt) => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <footer className="mt-12 pt-6 border-t border-gray-100 text-center text-xs text-gray-400">
        {mounted && (
          <p>
            {prompts.length} prompt{prompts.length !== 1 ? 's' : ''} saved
            locally
          </p>
        )}
      </footer>
    </div>
  );
}
