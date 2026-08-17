// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gradely IGCSE Prep — 24/7 AI Tutor + Weekly Live Masterclasses',
  description: 'Ace your Cambridge & Edexcel IGCSE exams with 24/7 AI Prep + Live Weekly Masterclasses.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-[#F6F9FE] text-[#08142E]">{children}</body>
    </html>
  );
}