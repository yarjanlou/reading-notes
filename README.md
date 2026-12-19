# Reading Notes

Open a book for a short overview of its main argument. Open a chapter for a 30-second recap and the key ideas.

The plain Markdown files in [content/books](./content/books/) are the source of truth. Read them directly in GitHub or a text editor, or use the Next.js and Fumadocs site for navigation and full-text search.

## Bookshelf

- [Bulletproof Problem Solving](./content/books/bulletproof-problem-solving/index.md) by Charles Conn and Robert McLean · [Review Chapter 1](./content/books/bulletproof-problem-solving/01-problem-solving-approach.md)

The site counts chapter summaries, including drafts. Only the reader can say which chapters they have finished.

## How the repository fits together

| Path | Purpose |
| --- | --- |
| [AGENTS.md](./AGENTS.md) | Instructions for adding books, maintaining notes and helping the reader review. |
| [templates/book.md](./templates/book.md) and [templates/chapter.md](./templates/chapter.md) | Copy these to start a book or chapter. |
| `content/books/<book>/index.md` | Book summary, chapter list and source details. |
| `content/books/<book>/NN-short-title.md` | Chapter recap, key ideas and any personal reflections. |
| [source.config.ts](./source.config.ts) and [lib/source.ts](./lib/source.ts) | Validate the YAML metadata and load the Markdown collection. |
| [app/](./app/) | Render the bookshelf at `/`, book and chapter pages under `/books/`, and search at `/api/search`. |
| [scripts/](./scripts/) and [tests/](./tests/) | Check content links and exercise the built site’s navigation and search. |

## Working with an AI agent

Start with the [agent guide](./AGENTS.md). For a new book, write the summary at the top of its index and link the book on this shelf. If you have only part of the book, label the summary as a draft and say what it covers. As you add chapters, link them from the index and update the overview.

For example, after sharing a chapter or highlights, ask “Draft Chapter 2 of *Bulletproof Problem Solving* and keep my comments under **My thoughts**.” To practice later, ask “Quiz me on Chapter 1, one question at a time.”

## Open the site

Tested with Node.js 24 and npm. From this folder, run

```sh
npm ci
npm run dev
```

Open [the bookshelf](http://localhost:3000). To run alongside another knowledge base, use `npm run dev -- --port 3001`.

## Build and deploy

```sh
npm run typecheck
npm run build
npm test
npm start
```

The build checks relative Markdown links and validates frontmatter. Run the tests after a production build. To deploy, use a Next.js host with the repository root as the project directory, `npm ci` to install and `npm run build` to build. A Node host runs `npm start`. The built-in search endpoint at `/api/search` needs a server.

**Keep the deployment private.** Require authentication for the site, search endpoint and preview deployments before publishing personal reflections. Drafts are visible and searchable. Keep books and source scans outside the repository.
