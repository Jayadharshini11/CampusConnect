import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import env from './config/env.js';
import logger from './utils/logger.js';
import v1Routes from './routes/index.js';
import { apiLimiter } from './middleware/rateLimit.middleware.js';
import { sanitizeInput } from './middleware/sanitize.middleware.js';
import { notFound, errorHandler } from './middleware/error.middleware.js';

const app = express();
app.set('trust proxy', 1);

app.use(helmet());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || env.corsOrigins.includes(origin)) {
        return callback(null, true);
      }
      const corsError = new Error('Not allowed by CORS');
      corsError.statusCode = 403;
      return callback(corsError);
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
app.use(sanitizeInput);
app.use('/api/v1', apiLimiter);

if (env.nodeEnv === 'development') {
  app.use(morgan('dev'));
} else if (env.nodeEnv === 'production') {
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      logger.info({
        method: req.method,
        path: req.originalUrl,
        statusCode: res.statusCode,
        durationMs: Date.now() - start,
      });
    });
    next();
  });
}

app.use('/api/v1', v1Routes);

app.use(notFound);
app.use(errorHandler);

export default app;
