import type { Metadata } from 'next';
import { Toaster } from 'sonner';

import '@fontsource/instrument-serif/latin-400-italic.css';
import './globals.css';
import './experience.css';
import './graphics.css';

const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : 'http://localhost:3000');
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  authors: [{ name: 'Shivani Toorpu' }],
  openGraph: {
    type: 'website',
    title: 'Shivani Toorpu · Software Engineering Portfolio',
    description: 'Explore my web applications, APIs and research in AI.',
  },
  twitter: { card: 'summary_large_image' },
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
        <a className="skip" href="#home">
          Skip to content
        </a>
        {children}
        <Toaster theme="dark" />
      </body>
    </html>
  );
}
