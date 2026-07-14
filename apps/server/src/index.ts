import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from "cookie-parser";
import dotenv from 'dotenv';
dotenv.config();

import adminRoutes from './routes/admins.route';
import usersRoutes from './routes/users.route';
import blogsRoutes from './routes/blogs.route';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(helmet());

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  process.env.FRONTEND_URL,
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cookieParser());

app.use('/api/admins', adminRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/blogs', blogsRoutes);


app.get('/healthcheck', (_, res) => {
  res.status(200).json({ status: 'success', message: 'Server is healthy' });
});

app.listen(PORT, () => {
  console.log(`[server]: Server is running at http://localhost:${PORT}`);
});
