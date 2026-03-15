import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectRedis } from './config/redis.js';
import locationRoutes from './routes/locationRoutes.js';

dotenv.config();

const app = express();
app.use(cors()); // Tüm isteklere izin ver (Geliştirme aşamasında hayat kurtarır)
app.use(express.json());

// Rotaları bağla
app.use('/api/locations', locationRoutes);

const start = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI as string);
        await connectRedis();
        
        const PORT = process.env.PORT || 3004;
        app.listen(PORT, () => {
            console.log(`📡 [Query Service]: Servis hazır, port: ${PORT}`);
        });
    } catch (error) {
        console.error("💥 Query Service başlatılamadı:", error);
    }
};

start();