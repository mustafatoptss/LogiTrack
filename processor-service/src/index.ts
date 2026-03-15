import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectRedis } from './config/redis.js';
import { startConsumer } from './services/consumer.js';

// 1. ÖNCE .env YÜKLE!
dotenv.config();

const run = async () => {
    try {
        // 2. MONGODB BAĞLANTISI
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("🍃 [MongoDB]: Bağlandı.");

        // 3. REDIS BAĞLANTISI
        await connectRedis();

        // 4. KUYRUĞU DİNLEMEYE BAŞLA
        await startConsumer();

        console.log("🚀 [Processor]: Sistem Tam Kapasite Yayında!");
    } catch (err) {
        console.error("💥 Başlatma Hatası:", err);
    }
};

run();