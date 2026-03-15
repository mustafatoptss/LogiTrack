import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import { connectRabbitMQ } from './config/rabbit.js';
import { socketAuth } from './middleware/authMiddleware.js';
import { sendPositionToQueue } from './services/producer.js';

// 1. Ayarları yükle
dotenv.config();

// 2. RabbitMQ Bağlantısını başlat
connectRabbitMQ();

const app = express();
const httpServer = createServer(app);

// 3. Socket Sunucusunu ayağa kaldır
const io = new Server(httpServer, {
    cors: { origin: "*" }
});

// Dashboard izleyicileri için token gerektirmeyen namespace
const observeNamespace = io.of('/observe');

// 4. GÜVENLİK KAPISINI TAK - Sadece ana namespace (araçlar) için
io.use(socketAuth);

// 5. ARAÇ BAĞLANTILARI (Token gerektirir)
io.on('connection', (socket) => {
    const userData = (socket as any).user;
    console.log(`🚚 [Socket]: Yeni araç bağlandı: ${userData.username} (ID: ${userData.id})`);

    socket.on('update_location', (data) => {
        const enrichedData = {
            ...data,
            userId: userData.id || userData._id,
            serverTimestamp: new Date()
        };

        // 1. Veriyi işlemesi için kuyruğa at (DB/Redis için)
        sendPositionToQueue(enrichedData);

        // 2. Dashboard izleyicilerine canlı yayın (/observe namespace)
        observeNamespace.emit('location_update', enrichedData);

        console.log(`📡 [Broadcast]: ${enrichedData.userId} konumu yayıldı.`);
    });

    socket.on('disconnect', () => {
        console.log(`🚫 [Socket]: Araç bağlantısı koptu: ${userData.username}`);
    });
});

// 6. DASHBOARD İZLEYİCİLERİ (Token gerektirmez, sadece dinler)
observeNamespace.on('connection', (socket) => {
    console.log(`👁️ [Observer]: Dashboard bağlandı: ${socket.id}`);
    socket.on('disconnect', () => {
        console.log(`👁️ [Observer]: Dashboard bağlantısı koptu: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 3002;
httpServer.listen(PORT, () => {
    console.log(`📡 [Ingestion Service]: Dinleniyor... Port: ${PORT}`);
});