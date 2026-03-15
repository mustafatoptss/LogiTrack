# 1. Aşama: Derleme (Build)
FROM node:20-alpine AS builder

WORKDIR /app

# Paket listelerini kopyala ve bağımlılıkları kur
COPY package*.json ./
RUN npm install

# Kaynak kodunu kopyala ve TS -> JS derlemesi yap
COPY . .
RUN npm run build

# 2. Aşama: Çalıştırma (Production)
FROM node:20-alpine

WORKDIR /app

# Sadece gerekli olan paketleri ve derlenmiş kodu al
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Uygulamayı başlat
CMD ["node", "dist/index.js"]