import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gradely IGCSE | Personalised learning support',
  description: 'Personalised IGCSE learning support from Gradely: find gaps, practise with purpose and build confidence with tutor support.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className="scroll-smooth"><body className="antialiased text-[#061D52]">{children}</body></html>;
}
