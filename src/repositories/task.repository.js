
import { pool } from '../config/database.js';

function mapTask(row) {
  if (!row) return null;

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    status: row.status,
    priority: row.priority,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export const taskRepository = {
  async findAll() {
    const result = await pool.query(
      'SELECT * FROM tasks ORDER BY created_at DESC'
    );

    return result.rows.map(mapTask);
  },

  async findById(id) {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE id = $1',
      [id]
    );

    return mapTask(result.rows[0]);
  },

  async create(data) {
    const result = await pool.query(
      `INSERT INTO tasks (title, description, priority)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [
        data.title,
        data.description || '',
        data.priority || 'medium'
      ]
    );

    return mapTask(result.rows[0]);
  },

  async update(id, data) {
    const allowedFields = {
      title: 'title',
      description: 'description',
      status: 'status',
      priority: 'priority'
    };

    const fields = Object.keys(data).filter(
      (key) => allowedFields[key]
    );

    if (fields.length === 0) {
      return this.findById(id);
    }

    const values = fields.map((field) => data[field]);

    const setClauses = fields.map(
      (field, index) => `${allowedFields[field]} = $${index + 1}`
    );

    values.push(id);

    const result = await pool.query(
      `UPDATE tasks
       SET ${setClauses.join(', ')}, updated_at = NOW()
       WHERE id = $${values.length}
       RETURNING *`,
      values
    );

    return mapTask(result.rows[0]);
  },

  async delete(id) {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1',
      [id]
    );

    return result.rowCount > 0;
  }
};
