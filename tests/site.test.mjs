import assert from 'node:assert/strict';
import { Socket } from 'node:net';
import test from 'node:test';
import next from 'next';
import { createRequestResponseMocks } from 'next/dist/server/lib/mock-request.js';

test('a reader can open a chapter from the shelf, its book and search', async (t) => {
  const app = next({ dev: false });
  await app.prepare();
  t.after(() => app.close());
  const book = '/books/bulletproof-problem-solving';
  const chapter = `${book}/01-problem-solving-approach`;

  // Exercise Next's production handler without opening a listening port.
  async function request(url) {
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
    return html.match(/<article\b[^>]*>(.*?)<\/article>/s)[1].replaceAll('<!-- -->', '');
  }

  const shelf = await article('/');
  assert.ok(shelf.includes(`href="${book}"`));
  assert.match(shelf, /\d+ of 10 chapters summarized/);
  assert.match(shelf, /Review Chapter \d+/);
  const overview = await article(book);
  assert.ok(overview.includes(`href="${chapter}"`));
  assert.ok(!overview.includes('.md"'));
  const note = await article(chapter);
  assert.ok(note.includes(`href="${book}"`));
  assert.ok(note.includes('id="key-ideas"'));
  assert.doesNotMatch(note, /review-questions/);

  const search = JSON.parse(await request('/api/search?query=one-day%20answer'));
  assert.ok(search.some((result) => result.url.split('#')[0] === chapter));
});
