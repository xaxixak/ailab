import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ailab — Prompt Library',
  description: 'Save, organize, and reuse your best AI prompts',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  );
}
