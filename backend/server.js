import express from 'express';
import { connectDB } from './db/MongoDB.js';        
import dotenv from 'dotenv';
import authRoutes from './routes/auth.route.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const port = 5000;
app.use(authRoutes);
app.use(express.json());

app.listen(port, () => {
    connectDB();
    console.log(`Server is running on port ${port}`);
});