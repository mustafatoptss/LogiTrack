import axios from 'axios';
import { io } from 'socket.io-client';
import dotenv from 'dotenv';

dotenv.config();

// AYARLAR
const AUTH_URL = 'http://localhost:3001/api/auth/login';
const INGESTION_URL = 'http://localhost:3002';
const VEHICLE_ID = '32-SDU-1923';

// Başlangıç Koordinatları (Isparta / SDÜ Kampüsü)
let currentPos = {
    lat: 37.8300,
    lng: 30.5250
};

async function startSimulator() {
    try {
        console.log("🚚 [Simulator]: Giriş yapılıyor...");
        
        // 1. ADIM: AUTH SERVİSİNDEN BİLET AL
        const loginRes = await axios.post(AUTH_URL, {
            username: 'deneme2', // Auth servisindeki kayıtlı kullanıcı
            password: 'deneme2'
        });

        const token = loginRes.data.token;
        console.log("🎫 [Simulator]: Bilet alındı, Ingestion'a bağlanılıyor...");

        // 2. ADIM: INGESTION'A SOCKET İLE BAĞLAN
        const socket = io(INGESTION_URL, {
            auth: { token }
        });

        socket.on('connect', () => {
            console.log("🟢 [Simulator]: Bağlantı başarılı! Veri akışı başlıyor...");

            // 3. ADIM: HER 2 SANİYEDE BİR KONUM GÖNDER
            setInterval(() => {
                // Konumu rastgele küçük miktarlarda değiştirerek hareket simülasyonu yapıyoruz
                currentPos.lat += (Math.random() - 0.5) * 0.001;
                currentPos.lng += (Math.random() - 0.5) * 0.001;

                const payload = {
                    vehicleId: VEHICLE_ID,
                    lat: currentPos.lat.toFixed(6),
                    lng: currentPos.lng.toFixed(6),
                    timestamp: new Date()
                };

                socket.emit('update_location', payload);
                console.log(`🚀 [Sent]: Lat: ${payload.lat}, Lng: ${payload.lng}`);
            }, 2000);
        });

        socket.on('connect_error', (err) => {
            console.error("❌ [Simulator]: Bağlantı hatası!", err.message);
        });

    } catch (error: any) {
        console.error("💥 [Simulator]: Bir hata oluştu!", error.response?.data || error.message);
    }
}

startSimulator();