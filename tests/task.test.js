
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';
import { pool } from '../src/config/database.js';

let taskId;

after(async () => {
  try {
    if (taskId) {
      await pool.query('DELETE FROM tasks WHERE id = $1', [taskId]);
    }
  } finally {
    await pool.end();
  }
});

test('Task Management API', async (t) => {

  await t.test('GET /health should return healthy status', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);

    assert.equal(response.body.success, true);
    assert.equal(response.body.status, 'healthy');
  });

  await t.test('GET /api/v1/tasks should return task list', async () => {
    const response = await request(app)
      .get('/api/v1/tasks')
      .expect(200);

    assert.equal(response.body.success, true);
    assert.ok(Array.isArray(response.body.data));
  });

  await t.test('POST should create a new task', async () => {
    const response = await request(app)
      .post('/api/v1/tasks')
      .send({
        title: 'Build Node.js application',
        description: 'Complete Phase 2',
        priority: 'high'
      })
      .expect(201);

    assert.equal(response.body.success, true);
    assert.equal(response.body.data.title, 'Build Node.js application');

    taskId = response.body.data.id;
    assert.ok(taskId);
  });

  await t.test('GET should retrieve the created task', async () => {
    const response = await request(app)
      .get(`/api/v1/tasks/${taskId}`)
      .expect(200);

    assert.equal(response.body.data.id, taskId);
    assert.equal(response.body.data.title, 'Build Node.js application');
  });

  await t.test('PUT should update the task', async () => {
    const response = await request(app)
      .put(`/api/v1/tasks/${taskId}`)
      .send({ status: 'in_progress' })
      .expect(200);

    assert.equal(response.body.data.status, 'in_progress');
  });

  await t.test('DELETE should remove the task', async () => {
    await request(app)
      .delete(`/api/v1/tasks/${taskId}`)
      .expect(200);

    await request(app)
      .get(`/api/v1/tasks/${taskId}`)
      .expect(404);

    taskId = null;
  });

  await t.test('POST should reject an empty title', async () => {
    const response = await request(app)
      .post('/api/v1/tasks')
      .send({ title: '' })
      .expect(400);

    assert.equal(response.body.success, false);
  });

});
