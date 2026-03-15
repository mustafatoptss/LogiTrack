# LogiTrack V2 - Real-Time Microservices Fleet Management System

**Proje Sahibi:** Mustafa İsmail Toptaş

LogiTrack V2, yüksek ölçeklenebilirliğe sahip, event-driven (olay güdümlü) mimari ile tasarlanmış gelişmiş bir araç takip ve filo yönetim sistemidir. Bu proje, binlerce araçtan gelen anlık konum verilerini düşük gecikme süresiyle işlemek ve görselleştirmek amacıyla modern mikroservis örüntüleri kullanılarak geliştirilmiştir.

## 🚀 Mimari Genel Bakış

Sistem, sorumlulukların ayrılması (Separation of Concerns) ve hata izolasyonu prensiplerine göre 4 ana mikroservis üzerine inşa edilmiştir:

1.  **Auth Service:** Kullanıcı yönetimi ve JWT tabanlı kimlik doğrulama süreçlerini yönetir.
2.  **Ingestion Service:** Araçlardan gelen anlık (real-time) verileri Socket.io üzerinden kabul eder ve bu verileri kaybolmaması için RabbitMQ kuyruğuna aktarır.
3.  **Processor Service:** RabbitMQ kuyruğundaki verileri asenkron olarak tüketir. Veriyi işleyerek iki farklı veri deposuna yazar:
    *   **Redis:** Son bilinen konumların (latest positions) anlık olarak okunabilmesi için "Fast-Access" katmanı.
    *   **MongoDB:** Geçmiş verilerin analizi için kalıcı depolama katmanı.
4.  **Query Service:** Frontend için gerekli olan anlık konum ve geçmiş rota verilerini sunan API servisidir.

## 🛠️ Teknik Yığın (Tech Stack)

*   **Frontend:** Next.js, Tailwind CSS, Leaflet.js, Socket.io Client
*   **Backend:** Node.js, Express, TypeScript
*   **Real-time:** Socket.io, WebSockets
*   **Event Broker:** RabbitMQ
*   **Databases:** MongoDB (Persistent Store), Redis (In-Memory Cache)
*   **Orchestration:** Docker, Docker Compose

## 🏗️ Neden Bu Mimari? (Senior Developer Bakış Açısı)

Bir sistemin sadece çalışması değil, yük altında nasıl davrandığı önemlidir. LogiTrack V2 şu özellikleri sayesinde profesyonel bir çözüm sunar:

*   **Event-Driven Scalability:** Ingestion servisi, gelen veriyi doğrudan veritabanına yazmak yerine RabbitMQ'ya paslar. Bu, veritabanı yavaşlasa bile sistemin veri kaybetmesini önler ve "backpressure" yönetimini sağlar.
*   **Microservices Isolation:** Her servis kendi veri tabanı veya sorumluluk alanına sahiptir. Bir servisin çökmesi tüm sistemi durdurmaz.
*   **Optimized Data Flows:** Canlı harita verileri doğrudan Redis üzerinden çekilerek veritabanı yükü minimize edilir. Geçmiş sorgular ise MongoDB üzerinden yürütülür.
*   **Docker Orchestration:** Tüm sistem tek bir komutla (`docker-compose up`) ayağa kaldırılabilir ve bulut ortamlarına (AWS, GCP, Azure) kolayca deplo edilebilir.

## 📦 Kurulum ve Çalıştırma

Projenin tüm servislerini ayağa kaldırmak için bilgisayarınızda Docker ve Docker Compose'un kurulu olması yeterlidir:

```bash
# Projeyi klonlayın
git clone https://github.com/mustafatoptss/LogiTrack
cd LogiTrack

# Tüm servisleri ayağa kaldırın
docker-compose up --build
```

Servisler ayağa kalktıktan sonra:
*   **Frontend:** `http://localhost:3000`
*   **Auth API:** `http://localhost:3001`
*   **Ingestion API:** `http://localhost:3002`
*   **Query API:** `http://localhost:3004`

---
*Bu proje, modern yazılım mimarilerini ve gerçek zamanlı veri işleme disiplinlerini sergilemek amacıyla Mustafa İsmail Toptaş tarafından geliştirilmiştir.*
