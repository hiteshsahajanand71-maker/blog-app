import express from 'express';
import {  Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from "cookie-parser";
import dotenv from 'dotenv';

import adminRoutes from './routes/admins.route';
import usersRoutes from './routes/users.route';
import blogsRoutes from './routes/blogs.route';


// 1. Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    optionsSuccessStatus: 200,
  })
);
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cookieParser());

// All the Routes will be prefixed with /api
app.use('/api/admins', adminRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/blogs', blogsRoutes);


app.get('/healthcheck', (_, res) => {
  res.status(200).json({ status: 'success', message: 'Server is healthy' });
});

app.get('/', (_, res: Response) => {
  res.send('Application works!');
});

app.listen(PORT, () => {
  console.log(`Application started on port ${PORT}!`);
});