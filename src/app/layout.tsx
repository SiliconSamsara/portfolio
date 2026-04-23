import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SiliconSamsara — AI Agent Developer',
  description: 'Full-stack developer building AI agents, automation products, and web experiences. Django, React, Next.js, Python.',
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
