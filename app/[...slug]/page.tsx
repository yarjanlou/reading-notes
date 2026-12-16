import { notFound } from 'next/navigation';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/notebook/page';
import defaultMdxComponents, { createRelativeLink } from 'fumadocs-ui/mdx';
import { source } from '@/lib/source';

type Props = { params: Promise<{ slug: string[] }> };

export default async function Page({ params }: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  const { data } = page;
  const isBook = data.type === 'book';
  const MDX = data.body;

  return (
    <DocsPage toc={data.toc}>
      {!isBook && (
        <p className="text-sm font-semibold text-fd-primary">
          Chapter {data.chapter} · <span className="capitalize">{data.status}</span>
        </p>
      )}
      <DocsTitle>{data.title}</DocsTitle>
      {isBook ? (
        <p className="text-fd-muted-foreground">{data.authors.join(' · ')}</p>
      ) : (
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-fd-muted-foreground">
          {data.pages && <span>Print pp. {data.pages}</span>}
          {data.pdf_pages && <span>PDF pp. {data.pdf_pages}</span>}
          {data.toc.some((item) => item.url === '#review-questions') && (
            <a className="font-medium text-fd-primary underline underline-offset-4" href="#review-questions">
              Review questions
            </a>
          )}
          <span className="basis-full">{data.tags.join(' · ')}</span>
        </div>
      )}
      <DocsDescription className="mb-3">{data.description}</DocsDescription>
      <DocsBody className={isBook ? 'book-overview' : undefined}>
        <MDX components={{ ...defaultMdxComponents, a: createRelativeLink(source, page) }} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  return { title: page.data.title, description: page.data.description };
}
