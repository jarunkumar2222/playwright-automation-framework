import { test, expect } from '@playwright/test';

/**
 * API tests using Playwright's built-in request context — no browser needed.
 * Target: JSONPlaceholder, a free public REST sandbox.
 */
const BASE = 'https://jsonplaceholder.typicode.com';

test.describe('JSONPlaceholder — REST API', () => {
  test('GET /posts/1 returns the expected post @smoke', async ({ request }) => {
    const res = await request.get(`${BASE}/posts/1`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty('id', 1);
    expect(body).toHaveProperty('title');
  });

  test('POST /posts creates a resource', async ({ request }) => {
    const res = await request.post(`${BASE}/posts`, {
      data: { title: 'automation', body: 'playwright', userId: 1 },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body).toMatchObject({ title: 'automation', userId: 1 });
  });
});
