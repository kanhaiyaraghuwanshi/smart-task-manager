import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/',(req, res) => {
    res.json({message: "smart task manager api working!"});
});

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;



app.listen(PORT, () => {
    console.log(`server is running on ${PORT} `);
});