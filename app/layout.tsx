import './global.css';
import type { ReactNode } from 'react';
import { BookOpen } from 'lucide-react';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { source } from '@/lib/source';

export const metadata = {
  title: { default: 'Reading Notes', template: '%s · Reading Notes' },
  description: 'Short book and chapter summaries for quick review.',
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col antialiased">
        <RootProvider
          search={{ options: { type: 'static', api: `${process.env.PAGES_BASE_PATH ?? ''}/api/search.json` } }}
        >
          <DocsLayout
            tree={source.pageTree}
            sidebar={{ defaultOpenLevel: 2 }}
            nav={{
              title: (
                <span className="inline-flex items-center gap-2 font-semibold">
                  <BookOpen className="size-5 text-fd-primary" aria-hidden />
                  Reading Notes
                </span>
              ),
            }}
          >
            {children}
          </DocsLayout>
        </RootProvider>
      </body>
    </html>
  );
}
