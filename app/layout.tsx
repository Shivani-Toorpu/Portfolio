import type { Metadata } from 'next';
import { Toaster } from 'sonner';

import './globals.css';

export const metadata: Metadata = {
  title: 'Shivani Toorpu · Computer Science Graduate',
  description:
    'May 2026 CSE graduate in Hyderabad seeking entry-level software engineering roles. I build web applications, REST APIs and AI tools. Explore my projects and research on multilingual claim verification.',
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Toaster theme="dark" />
      </body>
    </html>
  );
}
