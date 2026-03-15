import * as amqp from "amqplib";
import { redisClient } from "../config/redis.js";
import LocationLog from "../models/LocaitonLog.js";

export const startConsumer = async () => {
  // 1. RabbitMQ'ya bağlan
  let connection;
  let retries = 5;
  while (retries > 0) {
    try {
      connection = await amqp.connect(process.env.RABBITMQ_URL as string);
      console.log("🐇 [RabbitMQ]: Bağlantı sağlandı.");
      break;
    } catch (err) {
      console.error(`❌ [RabbitMQ]: Bağlantı hatası! Kalan deneme: ${retries - 1}`, err);
      retries -= 1;
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }

  if (!connection) {
    console.error("❌ [RabbitMQ]: Bütün denemeler başarısız oldu. Çıkış yapılıyor.");
    process.exit(1);
  }

  const channel = await connection.createChannel();

  // 2. Dinlenecek kuyruğu tanımla
  const queue = "position_queue";
  await channel.assertQueue(queue, { durable: true });

  console.log("👷 [Processor]: Kuyruk dinleniyor...");

  // 3. Mesajı Yakala
  channel.consume(queue, async (msg) => {
    if (msg !== null) {
      const data = JSON.parse(msg.content.toString());
     if (!data.userId) {
                console.error("⚠️ Bozuk veri yakalandı (userId yok!):", data);
                channel.ack(msg); // Mesajı 'onayladık' ki kuyruktan silinsin, bizi darlamasın.
                return;
            }

      try {
        // REDIS: Anlık konum (En son nerede?)
        await redisClient.set(`last_pos:${data.userId}`, JSON.stringify(data));

        // MONGODB: Geçmiş kaydı (Dün neredeydi?)
        const log = new LocationLog({
          userId: data.userId,
          lat: data.lat,
          lng: data.lng,
          timestamp: data.time,
        });
        await log.save();

        // Onay ver (Ack): "Tamam kanka, silebilirsin"
        channel.ack(msg);
        console.log(`✅ İşlendi: ${data.userId}`);
      } catch (err) {
        console.error("❌ Hata:", err);
        channel.nack(msg); // Hata oldu, mesajı geri koy!
      }
    }
  });
};
