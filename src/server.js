
import app from './app.js';
import { env } from './config/env.js';

const server = app.listen(env.port, () => {
  console.log(`${env.appName} is running on port ${env.port}`);
  console.log(`Environment: ${env.nodeEnv}`);
});

function shutdown(signal) {
  console.log(`${signal} received. Shutting down server...`);

  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });

  setTimeout(() => {
    console.error('Forced shutdown after timeout');
    process.exit(1);
  }, 10000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
