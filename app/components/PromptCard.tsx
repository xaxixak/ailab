'use client';

import { useState } from 'react';
import { Prompt } from '@/lib/types';

const CATEGORY_COLORS: Record<string, string> = {
  chat: 'bg-purple-100 text-purple-700',
  code: 'bg-green-100 text-green-700',
  writing: 'bg-blue-100 text-blue-700',
  image: 'bg-pink-100 text-pink-700',
  analysis: 'bg-amber-100 text-amber-700',
  other: 'bg-gray-100 text-gray-600',
};

interface Props {
  prompt: Prompt;
  onEdit: (prompt: Prompt) => void;
  onDelete: (id: string) => void;
}

export default function PromptCard({ prompt, onEdit, onDelete }: Props) {
  const [copied, setCopied] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDelete() {
    if (confirmDelete) {
      onDelete(prompt.id);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-3 hover:border-sky-200 hover:shadow-sm transition-all">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-gray-900 text-sm leading-tight">
          {prompt.title}
        </h3>
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${CATEGORY_COLORS[prompt.category]}`}
        >
          {prompt.category}
        </span>
      </div>

      <p className="text-gray-600 text-xs leading-relaxed line-clamp-4 flex-1 font-mono whitespace-pre-line">
        {prompt.content}
      </p>

      {prompt.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {prompt.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-gray-50 border border-gray-200 text-gray-500 px-2 py-0.5 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex gap-2 pt-1 border-t border-gray-50">
        <button
          onClick={handleCopy}
          className={`flex-1 text-xs py-1.5 rounded-lg font-medium transition-colors ${
            copied
              ? 'bg-green-50 text-green-600 border border-green-200'
              : 'bg-sky-50 text-sky-600 hover:bg-sky-100 border border-sky-100'
          }`}
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
        <button
          onClick={() => onEdit(prompt)}
          className="px-3 text-xs py-1.5 rounded-lg font-medium bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-100 transition-colors"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className={`px-3 text-xs py-1.5 rounded-lg font-medium transition-colors ${
            confirmDelete
              ? 'bg-red-50 text-red-600 border border-red-200'
              : 'bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500 border border-gray-100'
          }`}
        >
          {confirmDelete ? 'Sure?' : '×'}
        </button>
      </div>
    </div>
  );
}
