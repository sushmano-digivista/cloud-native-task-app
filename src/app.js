
import express from 'express';
import { env } from './config/env.js';
import taskRoutes from './routes/task.routes.js';
import { notFoundHandler } from './middleware/not-found.js';
import { errorHandler } from './middleware/error-handler.js';

const app = express();

app.disable('x-powered-by');

app.use(express.json({ limit: '1mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    application: env.appName,
    status: 'healthy',
    environment: env.nodeEnv,
    timestamp: new Date().toISOString()
  });
});

// Task management API
app.use('/api/v1/tasks', taskRoutes);

// Centralized error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
