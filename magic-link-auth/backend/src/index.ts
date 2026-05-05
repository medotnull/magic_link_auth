import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
//import { prisma } from './lib/prisma'; // use in case of graceful shutdown, health checks, or startup DB checks

dotenv.config();

const app = express();

app.use(express.json());
app.use('/api/auth', authRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
})