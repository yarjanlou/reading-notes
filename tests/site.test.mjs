import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Socket } from 'node:net';
import { join } from 'node:path';
import test from 'node:test';
import { staticClient } from 'fumadocs-core/search/client/orama-static';
import next from 'next';
import { createRequestResponseMocks } from 'next/dist/server/lib/mock-request.js';

test('a reader can open a chapter from the shelf, its book and search', async (t) => {
  const basePath = process.env.PAGES_BASE_PATH;
  const app = basePath === undefined ? next({ dev: false }) : null;
  await app?.prepare();
  t.after(() => app?.close());
  const href = (path) => (app ? path : `${basePath}${path}/`);
  const book = '/books/bulletproof-problem-solving';
  const chapter = `${book}/01-problem-solving-approach`;

  async function request(url) {
    if (!app) {
      const file = url.endsWith('.json') ? url : join(url, 'index.html');
      return readFile(join('out', file), 'utf8');
    }

    // Exercise Next's production handler without opening a listening port.
    const { req, res } = createRequestResponseMocks({
      url,
      socket: new Socket(),
      headers: { host: 'localhost' },
    });
    await app.getRequestHandler()(req, res);
    await res.hasStreamed;
    assert.equal(res.statusCode, 200, url);
    return Buffer.concat(res.buffers).toString();
  }

  async function article(path) {
    const html = await request(path);
    assert.ok(html.includes(`${basePath ?? ''}/api/search.json`), `Search index URL on ${path}`);
    return html.match(/<article\b[^>]*>(.*?)<\/article>/s)[1].replaceAll('<!-- -->', '');
  }

  const shelf = await article('/');
  assert.ok(shelf.includes(`href="${href(book)}"`));
  assert.match(shelf, /\d+ of 10 chapters summarized/);
  assert.match(shelf, /Review Chapter \d+/);
  const overview = await article(book);
  assert.ok(overview.includes(`href="${href(chapter)}"`));
  assert.ok(!overview.includes('.md"'));
  const note = await article(chapter);
  assert.ok(note.includes(`href="${href(book)}"`));
  assert.ok(note.includes('id="key-ideas"'));
  assert.doesNotMatch(note, /review-questions/);

  const index = await request('/api/search.json');
  const client = staticClient({ from: `data:application/json,${encodeURIComponent(index)}` });
  const search = await client.search('one-day answer');
  assert.ok(search.some((result) => result.url.split('#')[0] === chapter));
});
