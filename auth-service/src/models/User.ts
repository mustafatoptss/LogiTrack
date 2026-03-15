import mongoose, { Schema, Document } from 'mongoose';

// TS Interface: Kod yazarken 'user.username' yazdığında hata yapmanı engeller
export interface IUser extends Document {
    username: string;
    password: string;
    role: 'admin' | 'driver';
}

const UserSchema: Schema = new Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'driver'], default: 'driver' }
}, { timestamps: true }); // Kayıt ve güncelleme tarihlerini otomatik ekler

export default mongoose.model<IUser>('User', UserSchema);