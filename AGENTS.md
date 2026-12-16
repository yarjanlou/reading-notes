# Working on Reading Notes

This is a personal collection of chapter summaries. Help the reader recall an idea months later, see how the author arrived at it and decide where to use it. Keep each note understandable on its own.

## Start here

1. Find the book on the [bookshelf](./README.md) or under `content/books/`. Read its `index.md` and check for an existing file for the requested chapter. Update it in place to preserve links, corrections and reflections.
2. Identify the edition and use the reader’s chapter, diagrams, end material and highlights. If you only have excerpts, label the draft’s limited coverage. If you have no source, ask for the chapter or notes. Never guess page numbers, quotations or the reader’s opinions.
3. For routine note work, edit Markdown only. Fumadocs builds navigation and search from `content/`. Leave generated `.source/` and `.next/` files alone. Keep PDFs, scans, credentials and machine-specific paths outside Git. Drafts are searchable.

## Add a book

Create `content/books/<book>/index.md`. Use a lowercase, hyphenated title for the folder, such as `bulletproof-problem-solving`. Follow the [existing book index](./content/books/bulletproof-problem-solving/index.md).

- Set `type: book`, `title`, `description`, `authors` (a list) and `chapters` (the total number in this edition).
- In the index body, record the edition or ISBN when available so later agents can check page references against the same copy.
- List the chapters in order with a question each helps answer. Mark chapters without summaries as “No notes yet” and leave them unlinked. Add the book to the root [README](./README.md).
- When the reader finishes the book, add an overall summary and a practical cheat sheet to its index. Keep their conclusions separate.

## Add or revise a chapter

Use [the chapter template](./templates/chapter.md) and [Chapter 1](./content/books/bulletproof-problem-solving/01-problem-solving-approach.md) as a worked example. Save one `NN-short-title.md` file beside the index. For Chapter 2 of the first book, the path would be `content/books/bulletproof-problem-solving/02-define-the-problem.md`.

| YAML field | What to enter |
| --- | --- |
| `type`, `book`, `chapter` | `chapter`, the exact book folder name and the positive chapter number, such as `2`. |
| `title`, `description` | The chapter title as printed and a short question or sentence describing its value. |
| `tags` | At least one topic. Reuse relevant tags across books. |
| `pages`, `pdf_pages` | Optional printed pages and PDF viewer positions. Quote each known range like `"31-48"`. Omit unknown fields. |
| `status` | Start with `draft`. Use `reviewed` only after the reader confirms the summary. Neither value records reading progress. |

- Open with **In 30 seconds**. Explain the main ideas in plain language, show the reasoning through an example and cite printed pages when known. Paraphrase the authors’ claims.
- Distinguish the book’s examples from added applications. Label AI-generated examples. Reserve **My thoughts** for the reader’s own words and preserve them when revising. Omit unused sections and template prompts.
- Keep the heading `## Review questions` so the site can link to it. Write specific questions the summary answers. Link back to `./index.md` and add related notes only when relevant.
- Update the matching row in the book index with a relative link such as `[Review Chapter 2](./02-define-the-problem.md)` once that file exists. Use ordinary Markdown with relative `.md` links and no JSX.

## Help the reader review

For a quiz, ask one question at a time and wait for an answer before offering feedback. For comparisons, link the relevant chapters and distinguish the authors’ positions from your synthesis. A review conversation alone does not change the files.

## Check the result

After editing, run `npm run build` and then `npm test` from the repository root. Install dependencies with `npm ci` on a fresh checkout. The build checks relative Markdown links in `content/` and validates [frontmatter](./source.config.ts). Check the edited index and any README links yourself. Report the paths changed, checks run and any gaps in the source.
