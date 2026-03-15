# 🚚 LogiTrack V2: Real-Time Microservices Fleet Management

LogiTrack V2, yüksek ölçeklenebilirlik ve düşük gecikme süresi (low-latency) odaklı, Event-Driven mimari ile tasarlanmış gelişmiş bir araç takip sistemidir. Binlerce araçtan gelen eşzamanlı konum verilerini asenkron olarak işlemek ve anlık olarak görselleştirmek amacıyla modern mikroservis örüntüleri kullanılarak geliştirilmiştir.

## 🏗️ Sistem Mimarisi & İş Akışı
Sistem, sorumlulukların tam ayrımı (Separation of Concerns) prensibiyle 4 temel servise bölünmüştür:

*   **Auth Service:** Kimlik doğrulama ve yetkilendirme (RBAC) süreçlerini yöneten merkezi servis.
*   **Ingestion Service (The Producer):** Araçlardan gelen yüksek trafikli Socket.io verilerini karşılar. Veriyi doğrudan veritabanına yazmak yerine RabbitMQ üzerine bırakarak sistemin darboğaz (bottleneck) yaşamasını engeller.
*   **Simulation Service:** Sahadaki gerçek araçları simüle eden, otomatik olarak giriş yapıp anlık rotalar üzerinde hareket verisi üreten test ve demo modülüdür.
*   **Processor Service (The Consumer):** Kuyruktaki verileri asenkron olarak tüketir. Akıllı veri dağıtımı yapar:
    *   **Hot Data (Redis):** Son konum verilerini milisaniyeler içinde erişim için önbelleğe alır.
    *   **Cold Data (MongoDB):** Geçmiş rota analizi için veriyi kalıcı depolar.
*   **Query Service:** Frontend'in ihtiyaç duyduğu geçmiş ve anlık verileri optimize edilmiş sorgularla sunan API katmanı.

## 🛠️ Teknoloji Yığını
*   **Backend:** Node.js, Express, TypeScript (Strict Mode)
*   **Real-time:** Socket.io (WebSockets)
*   **Message Broker:** RabbitMQ (Asynchronous Task Queue)
*   **Caching & NoSQL:** Redis (In-memory) & MongoDB (Persistent)
*   **Frontend:** Next.js 14, Tailwind CSS, Leaflet.js
*   **DevOps:** Docker, Docker Compose

## ⚡ Neden Bu Mimariyi Seçtim?
*   **Backpressure Yönetimi:** RabbitMQ kullanımı sayesinde, anlık veri girişi veritabanı yazma kapasitesini aşsa bile sistem çökmez, veriler kuyrukta güvenle bekler.
*   **Veri Katmanlandırma:** Canlı takip verileri Redis üzerinden çekilerek MongoDB üzerindeki I/O yükü %80 oranında azaltılmıştır.
*   **Hata İzolasyonu:** Servisler birbirinden bağımsız çalışır; örneğin Query Service dursa bile araç verileri Ingestion Service üzerinden alınmaya ve işlenmeye devam eder.

## ⚙️ Kurulum ve Çalıştırma

### 1. Ortam Değişkenleri
Güvenlik nedeniyle `.env` dosyaları repoya dahil edilmemiştir. Her servisin kök dizininde bir `.env.example` dosyası bulunmaktadır. Başlamadan önce bu dosyaları `.env` olarak kopyalayıp gerekli anahtarları (JWT Secret, DB URL vb.) tanımlamanız gerekmektedir.

> [!IMPORTANT]
> Üretim ortamında gizli anahtarlarınızı asla açık paylaşmayın!

### 2. Docker ile Başlatma
Proje tamamen containerize edilmiştir. Tüm sistemi tek bir komutla ayağa kaldırabilirsiniz:

```bash
docker-compose up --build
```

### 3. Simülasyonu Başlatma (Opsiyonel)
Sisteme canlı veri göndermek için simülatörü ayrıca çalıştırabilirsiniz:

```bash
cd simulation
npm install
npm run dev
```

### Servis Portları:
*   **Frontend:** `http://localhost:3000`
*   **Auth Service:** `http://localhost:3001`
*   **Ingestion Service:** `http://localhost:3002`
*   **Query Service:** `http://localhost:3004`

---
*Bu proje, Mustafa İsmail Toptaş tarafından büyük ölçekli sistem tasarımları ve gerçek zamanlı veri işleme disiplinlerini sergilemek amacıyla geliştirilmiştir.*