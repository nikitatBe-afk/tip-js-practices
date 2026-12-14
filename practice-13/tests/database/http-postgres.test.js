import assert from 'node:assert/strict';
import test from 'node:test';
import { createApp } from '../../src/app.js';
import { createPool } from '../../src/db.js';
import { createPostgresStore } from '../../src/store.js';
import { request, startServer } from '../support/http.js';

test('HTTP-запрос сохраняет задачу в PostgreSQL', async () => {
  const connectionString = process.env.DATABASE_URL?.trim();
  assert.ok(connectionString, 'Для test:db требуется отдельная учебная база в DATABASE_URL.');

  const pool = createPool(connectionString);
  const store = createPostgresStore(pool);
  let running;

  try {
    await store.reset();
    running = await startServer(createApp({ store }));

    const { response, body } = await request(running.origin, '/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Проверка БД через HTTP', priority: 'high', categoryId: 2 }),
    });

    assert.equal(response.status, 201);
    const result = await pool.query(
      'SELECT title, priority, category_id FROM public.tasks WHERE id = $1',
      [body.data.id],
    );
    assert.deepEqual(result.rows[0], {
      title: 'Проверка БД через HTTP',
      priority: 'high',
      category_id: 2,
    });
  } finally {
    if (running) {
      await running.close();
    }
    await store.reset();
    await pool.end();
  }
});
