import 'dotenv/config';
import express, { Request, Response } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';

import { config } from '@src/env.config';
import { errorHandler } from '@src/middlewares/error.middleware';
import userRouter from '@src/routes/user.routes';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

if (config.nodeEnv === 'production') {
  app.use(helmet());
}

app.use('/users', userRouter);

// Тестовый пинг
app.get('/', (_: Request, res: Response) => {
  return res.json({ status: 'API is running' });
});

app.use(errorHandler);

export default app;
