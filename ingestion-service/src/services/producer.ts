import { rabbitChannel } from '../config/rabbit.js';

export const sendPositionToQueue = (data: any) => {
    if (!rabbitChannel) {
        console.error("❌ [Producer]: Kanal hazır değil, mesaj gönderilemedi!");
        return;
    }

    // 1. VERİYİ PAKETLE (Serialization)
    // RabbitMQ nesne anlamaz, bayt yığını (Buffer) anlar. 
    // Önce JSON string'e, sonra Buffer'a çeviriyoruz.
    const messageBuffer = Buffer.from(JSON.stringify(data));

    // 2. KUYRUĞA FIRLAT
    rabbitChannel.sendToQueue('position_queue', messageBuffer, {
        // persistent: true -> Bu mesajı diske kaydet. 
        // Eğer mesaj kuyruktayken elektrik giderse, sistem açıldığında bu mesaj kaybolmaz.
        persistent: true 
    });

    console.log("🚀 [Producer]: Konum verisi kuyruğa fırlatıldı.");
};