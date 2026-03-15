import jwt from 'jsonwebtoken';
import { Socket } from 'socket.io';

// Socket.io Middleware yapısı (next fonksiyonu 'devam et' komutudur)
export const socketAuth = (socket: Socket, next: (err?: Error) => void) => {
    // 1. Sürücünün gönderdiği bileti (Token) alıyoruz
    // Client (Simülatör) bağlanırken 'auth' objesi içinde gönderir.
    const token = socket.handshake.auth.token;

    if (!token) {
        // Bilet yoksa içeri almayı reddet
        return next(new Error("Erişim reddedildi: Bilet (Token) bulunamadı."));
    }

    try {
        // 2. BİLET KONTROLÜ (İşte burası çok kritik!)
        // Auth servisine sormuyoruz! Kendi gizli anahtarımızla (JWT_SECRET) imzaya bakıyoruz.
        // Eğer mühür doğruysa, sürücü bilgilerini (id, role vb.) okuyabiliriz.
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string);

        // 3. Doğrulanmış kullanıcıyı socket nesnesine gömüyoruz
        // Böylece her mesaj geldiğinde "Bu mesaj kimden geldi?" diye tekrar bakmamıza gerek kalmaz.
        (socket as any).user = decoded;

        console.log(`✅ [Auth]: Sürücü doğrulandı -> ${(decoded as any).username}`);
        next(); // Her şey yolunda, bir sonraki aşamaya (connection) geçebilirsin.
    } catch (err) {
        // İmza yanlışsa veya süresi dolmuşsa buraya düşer
        return next(new Error("Erişim reddedildi: Geçersiz veya süresi dolmuş token."));
    }
};