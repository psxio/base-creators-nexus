import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

// Import Routes
import healthRouter from './routes/health';
import creatorsRouter from './routes/creators';
import badgesRouter from './routes/badges';
import payoutsRouter from './routes/payouts';

// Import Middleware
import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/requestLogger';
import { setupRedis } from './config/redis';
import { setupDatabase } from './config/database';

// Load env
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Security & Config
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.());
app.use(express.urlencoded({ extended: true }));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Logging
app.use(requestLogger);

// Routes
app.use('/health', healthRouter);
app.use('/api/creators', creatorsRouter);
app.use('/api/badges', badgesRouter);
app.use('/api/payouts', payoutsRouter);

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).({ error: 'Not Found' });
});

// Global Error Handler
app.use(errorHandler);

// Initialize Services
const startServer = async () => {
  try {
    await setupDatabase();
    await setupRedis();
    app.listen(PORT, () => {
      console.log(`Base Creators Nexus listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();