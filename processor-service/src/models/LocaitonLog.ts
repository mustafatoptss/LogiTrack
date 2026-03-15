import mongoose, { Schema, Document } from 'mongoose';

// TS Arayüzü: Kod içinde veri güvenliği sağlar.
export interface ILocationLog extends Document {
    userId: string;
    lat: number;
    lng: number;
    timestamp: Date;
}

const LocationLogSchema = new Schema({
    userId: { type: String, required: true, index: true }, // Sorgu hızı için indexledik
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    timestamp: { type: Date, default: Date.now }
});

export default mongoose.model<ILocationLog>('LocationLog', LocationLogSchema);