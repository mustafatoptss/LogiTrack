# 1. Aşama: Bağımlılıkları Kur
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install

# 2. Aşama: Build (Derleme)
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# KRİTİK: Build sırasında backend URL'lerini içeri gömmemiz lazım
ENV NEXT_PUBLIC_AUTH_URL=http://localhost:3001
ENV NEXT_PUBLIC_INGESTION_URL=http://localhost:3002
ENV NEXT_PUBLIC_QUERY_URL=http://localhost:3004

RUN npm run build

# 3. Aşama: Çalıştırma (Runner)
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]