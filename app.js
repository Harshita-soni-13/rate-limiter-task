import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import userRouter from './routes/user.router.js';
import dataRouter from './routes/data.router.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/users', userRouter);
app.use('/api', dataRouter);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});