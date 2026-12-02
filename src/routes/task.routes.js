
import { Router } from 'express';

import { taskController } from '../controllers/task.controller.js';

const router = Router();

// Retrieve all tasks
router.get('/', taskController.getAllTasks);

// Retrieve a task by ID
router.get('/:id', taskController.getTaskById);

// Create a new task
router.post('/', taskController.createTask);

// Update an existing task
router.put('/:id', taskController.updateTask);

// Delete a task
router.delete('/:id', taskController.deleteTask);

export default router;
