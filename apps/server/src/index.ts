import express from 'express';
import {  Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import dotenv from 'dotenv';

import adminRoutes from './routes/admins.route';
import usersRoutes from './routes/users.route';
import blogsRoutes from './routes/blogs.route';


// 1. Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());

const allowedOrigins = [
  'http://localhost:3000',
];

const corsOptions = {
  origin: (origin: any, callback: any) => {
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Blocked by CORS policy'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true, 
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

app.use(express.json({ limit: '10kb' })); // Parse JSON bodies (with size protection)
app.use(express.urlencoded({ extended: true, limit: '10kb' })); // Parse URL-encoded bodies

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