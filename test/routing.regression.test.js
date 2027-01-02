import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('legacy app URLs redirect to their matching SPA views and retain task query parameters', async () => {
  const routes = {
    'dashboard.html': '#dashboard',
    'tasks.html': '#tasks',
    'companies.html': '#applications',
    'payments.html': '#finance',
    'calendar.html': '#calendar',
    'settings.html': '#settings',
    'career-focus.html': '#applications',
    'import.html': '#tasks',
    'tracker.html': '#applications'
  };
  const redirectScript = await readFile(path.join(root, 'js', 'legacy-route.js'), 'utf8');

  for (const [page, view] of Object.entries(routes)) {
    const html = await readFile(path.join(root, page), 'utf8');
    assert.match(html, /<script src="js\/legacy-route\.js"><\/script>/, `${page} should load the compatibility route`);

    let redirectTarget;
    const location = {
      pathname: `/app/${page}`,
      search: page === 'tasks.html' ? '?action=new&date=2027-01-03' : '',
      href: `https://example.test/app/${page}${page === 'tasks.html' ? '?action=new&date=2027-01-03' : ''}`,
      replace(target) {
        redirectTarget = target;
      }
    };

    runInNewContext(redirectScript, { URL, window: { location } });

    const destination = new URL(redirectTarget);
    assert.equal(destination.pathname, '/app/index.html', `${page} should resolve to the SPA entry point`);
    assert.equal(destination.hash, view, `${page} should open its matching SPA view`);
    if (page === 'tasks.html') {
      assert.equal(destination.search, '?action=new&date=2027-01-03');
    }
  }
});

test('service worker prefers fresh same-origin responses and falls back to cache offline', async () => {
  const workerSource = await readFile(path.join(root, 'sw.js'), 'utf8');
  const cachedResponses = new Map();
  const cache = {
    async match(request) {
      return cachedResponses.get(request.url) || null;
    },
    async put(request, response) {
      cachedResponses.set(request.url, response);
    }
  };
  let fetchHandler;
  const self = {
    registration: { scope: 'https://example.test/app/' },
    addEventListener(type, handler) {
      if (type === 'fetch') fetchHandler = handler;
    }
  };

  const runFetch = async (requestUrl) => {
    let responsePromise;
    const waitPromises = [];
    fetchHandler({
      request: { method: 'GET', url: requestUrl },
      respondWith(promise) {
        responsePromise = promise;
      },
      waitUntil(promise) {
        waitPromises.push(promise);
      }
    });
    const response = await responsePromise;
    await Promise.all(waitPromises);
    return response;
  };

  let networkFetch = async () => ({
    ok: true,
    status: 200,
    body: 'fresh',
    clone() {
      return this;
    }
  });
  runInNewContext(workerSource, {
    URL,
    Promise,
    self,
    caches: { open: async () => cache },
    fetch: (...args) => networkFetch(...args)
  });

  const requestUrl = 'https://example.test/app/companies.html';
  cachedResponses.set(requestUrl, { body: 'stale' });
  const freshResponse = await runFetch(requestUrl);
  assert.equal(freshResponse.body, 'fresh');
  assert.equal(cachedResponses.get(requestUrl).body, 'fresh');

  cachedResponses.set(requestUrl, { body: 'offline copy' });
  networkFetch = async () => {
    throw new Error('offline');
  };
  const offlineResponse = await runFetch(requestUrl);
  assert.equal(offlineResponse.body, 'offline copy');
});
