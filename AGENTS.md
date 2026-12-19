# Working on Reading Notes

This is a collection of short book and chapter summaries for quick review. Make each summary understandable on its own.

## Start here

1. Find the book on the [bookshelf](./README.md) or under `content/books/`. Read its `index.md` and check for an existing file for the requested chapter. Update it in place to preserve links, corrections and reflections.
2. Identify the edition and use the reader’s chapter, diagrams, end material and highlights. If you only have excerpts, label the draft’s limited coverage. If you have no source, ask for the chapter or notes. Never guess page numbers, quotations or the reader’s opinions.
3. For routine note work, edit Markdown only. Fumadocs builds navigation and search from `content/`. Leave generated `.source/` and `.next/` files alone. Keep PDFs, scans, credentials and machine-specific paths outside Git. Drafts are searchable.

## Add a book

Copy the [book template](./templates/book.md) to `content/books/<book>/index.md`. Use a lowercase, hyphenated title for the folder, as in the [existing book index](./content/books/bulletproof-problem-solving/index.md).

- Set `type: book`, `title`, `description`, `authors` (a list) and `chapters` (the total number in this edition).
- Start with `## Book summary`. In one or two short paragraphs, connect the main ideas and explain when they help. A reader should get the point without opening a chapter.
- Summarize only the material covered so far. Label partial summaries as drafts and name the source chapters. Remove the coverage line once the summary covers the whole book. Keep the reader’s own conclusions separate.
- List the chapters in order with a question each helps answer. Mark chapters without summaries as “No notes yet” and leave them unlinked. Add the book to the root [README](./README.md).
- Record the edition or ISBN when available so later agents can check page references against the same copy.

## Add or revise a chapter

Use [the chapter template](./templates/chapter.md) and [Chapter 1](./content/books/bulletproof-problem-solving/01-problem-solving-approach.md) as a worked example. Save one `NN-short-title.md` file beside the index. For Chapter 2 of the first book, the path would be `content/books/bulletproof-problem-solving/02-define-the-problem.md`.

| YAML field | What to enter |
| --- | --- |
| `type`, `book`, `chapter` | `chapter`, the exact book folder name and the positive chapter number, such as `2`. |
| `title`, `description` | The chapter title as printed and a short question or sentence describing its value. |
| `tags` | At least one topic. Reuse relevant tags across books. |
| `pages`, `pdf_pages` | Optional printed pages and PDF viewer positions. Quote each known range like `"31-48"`. Omit unknown fields. |
| `status` | Start with `draft`. Use `reviewed` only after the reader confirms the summary. Neither value records reading progress. |

- Aim for a one-minute read. Open with **In 30 seconds** and explain the central idea and why it matters in two or three sentences.
- Under **Key ideas**, paraphrase only the essential points in short bullets or numbered steps. Cite printed pages when known. Skip examples, applications and common mistakes unless requested. Label any AI-generated examples.
- Keep quizzes in the conversation. End the chapter with a link back to `./index.md`.
- Preserve the reader’s own words under **My thoughts** when present. Omit empty sections and template prompts.
- With each new chapter, update the book summary and its coverage. Keep the overview to one or two paragraphs as the book grows.
- Replace “No notes yet” in the matching index row with a link to the chapter. Use ordinary Markdown with relative `.md` links and no JSX.

## Help the reader review

For a quiz, ask one question at a time and wait for an answer before offering feedback. For comparisons, link the relevant chapters and distinguish the authors’ positions from your synthesis. A review conversation alone does not change the files.

## Check the result

After editing, run `npm run build` and then `npm test` from the repository root. Install dependencies with `npm ci` on a fresh checkout. The build checks relative Markdown links in `content/` and validates [frontmatter](./source.config.ts). Check the edited index and any README links yourself. Report the paths changed, checks run and any gaps in the source.
