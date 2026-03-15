import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI as string);
        console.log(`🍃 MongoDB Bağlantısı Başarılı: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ Hata: ${error instanceof Error ? error.message : error}`);
        process.exit(1); // Bağlantı olmazsa sistemi durdur
    }
};