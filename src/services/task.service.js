
import { taskRepository } from '../repositories/task.repository.js';

export const taskService = {
  async getAllTasks() {
    return await taskRepository.findAll();
  },

  async getTaskById(id) {
    const task = await taskRepository.findById(id);

    if (!task) {
      const error = new Error('Task not found');
      error.statusCode = 404;
      throw error;
    }

    return task;
  },

  async createTask(data) {
  if (!data.title || typeof data.title !== 'string' || !data.title.trim()) {
    const error = new Error('Task title is required');
    error.statusCode = 400;
    throw error;
  }

  return await taskRepository.create({
    ...data,
    title: data.title.trim()
  });
},

  async updateTask(id, data) {
    const existingTask = await taskRepository.findById(id);

    if (!existingTask) {
      const error = new Error('Task not found');
      error.statusCode = 404;
      throw error;
    }

    return await taskRepository.update(id, data);
  },

  async deleteTask(id) {
    const deleted = await taskRepository.delete(id);

    if (!deleted) {
      const error = new Error('Task not found');
      error.statusCode = 404;
      throw error;
    }

    return { message: 'Task deleted successfully' };
  }
};
