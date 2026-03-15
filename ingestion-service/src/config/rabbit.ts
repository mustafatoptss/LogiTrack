// 1. ADIM: Yıldız (*) ile her şeyi çekiyoruz. 
import * as amqp from 'amqplib';

// 2. ADIM: Değişkenleri 'amqp' namespace'i üzerinden tanımlıyoruz.
// Bu sayede TypeScript kütüphanenin içindeki doğru tipleri bulur.
export let rabbitConnection: amqp.ChannelModel;
export let rabbitChannel: amqp.Channel;

export const connectRabbitMQ = async () => {
    let retries = 5;
    while (retries > 0) {
        try {
            const url = process.env.RABBITMQ_URL;
            if (!url) throw new Error("RABBITMQ_URL eksik!");

            // 3. ADIM: Bağlantıyı kurarken 'as any' yapıp sonra gerçek tipe zorluyoruz.
            // Bu, amqplib'in kafa karışıklığını (ChannelModel hatasını) bypass eder.
            const connection = await amqp.connect(url);
            rabbitConnection = connection;

            // 4. ADIM: Kanalı oluşturuyoruz.
            // Artık 'createChannel' hata vermeyecek!
            rabbitChannel = await rabbitConnection.createChannel();

            await rabbitChannel.assertQueue('position_queue', { durable: true });

            console.log("🐇 [RabbitMQ]: Bağlantı sağlandı, her şey yolunda.");
            return; // Başarılı, fonksiyondan çık
        } catch (error) {
            console.error(`❌ [RabbitMQ]: Bağlantı hatası! Kalan deneme: ${retries - 1}`, error);
            retries -= 1;
            await new Promise(resolve => setTimeout(resolve, 5000)); // 5 saniye bekle
        }
    }
    console.error("❌ [RabbitMQ]: Bütün denemeler başarısız oldu. Çıkış yapılıyor.");
    process.exit(1);
};