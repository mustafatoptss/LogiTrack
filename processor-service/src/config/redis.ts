import { createClient } from 'redis';

// Redis istemcisini (client) dışarıdan erişilecek şekilde oluşturuyoruz.
export const redisClient = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

export const connectRedis = async () => {
    try {
        await redisClient.connect();
        console.log("⚡ [Redis]: Bağlantı başarılı.");
    } catch (err) {
        console.error("❌ [Redis]: Hata!", err);
    }
};