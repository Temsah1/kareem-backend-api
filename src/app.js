import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { config } from './config/index.js';
import { mountRoutes } from './routes/index.js';
import { notFoundHandler, globalErrorHandler } from './middleware/errorHandler.js';

const app = express();

// --------------- Configuration ---------------
app.set('case sensitive routing', true);


// --------------- Security Middleware ---------------
app.use(helmet());
app.use(cors({ origin: config.corsOrigin }));

// --------------- Request Parsing ---------------
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// --------------- Logging ---------------
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// --------------- Health Check ---------------
app.get('/api/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'Server is healthy' });
});

// --------------- API Routes ---------------
mountRoutes(app);

// --------------- Error Handling ---------------
app.use(notFoundHandler);
app.use(globalErrorHandler);

export { app };
