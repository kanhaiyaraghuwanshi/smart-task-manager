import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();
connectDB();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/',(req, res) => {
    res.json({message: "smart task manager api working!"});
});

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

const PORT = process.env.PORT || 5000;



app.listen(PORT, () => {
    console.log(`server is running on ${PORT} `);
});