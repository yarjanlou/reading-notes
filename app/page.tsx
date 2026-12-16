import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DocsPage, DocsTitle } from 'fumadocs-ui/layouts/notebook/page';
import { source } from '@/lib/source';

export default function Bookshelf() {
  const pages = source.getPages().map(({ data, slugs, url }) => ({ ...data, slugs, url }));
  const books = pages.filter((page) => page.type === 'book');
  const notes = pages.filter((page) => page.type === 'chapter');

  return (
    <DocsPage full footer={{ enabled: false }} breadcrumb={{ enabled: false }}>
      <DocsTitle>Bookshelf</DocsTitle>
      {books.length === 0 && <p>No books yet.</p>}
      <ul className="mt-3 divide-y border-y">
        {books.map((book) => {
          const chapters = notes.filter((note) => note.slugs[1] === book.slugs[1]);
          const [latest] = chapters.sort((a, b) => b.chapter - a.chapter);
          return (
            <li key={book.url} className="py-7">
              <h2 className="font-serif text-3xl tracking-tight">
                <Link className="hover:text-fd-primary hover:underline" href={book.url}>
                  {book.title}
                </Link>
              </h2>
              <p className="mt-1 text-fd-muted-foreground">{book.authors.join(' · ')}</p>
              <p className="mt-4 max-w-prose leading-7">{book.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                <span className="text-fd-muted-foreground">
                  {chapters.length} of {book.chapters} chapters summarized
                </span>
                {latest && (
                  <Link href={latest.url} className="inline-flex items-center gap-2 font-semibold text-fd-primary hover:underline">
                    Review Chapter {latest.chapter}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </DocsPage>
  );
}
