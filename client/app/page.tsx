"use client";
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { io } from 'socket.io-client';
import axios from 'axios';

// Haritayı dinamik yüklüyoruz (SSR kapalı)
const Map = dynamic(() => import('@/components/Map'), { ssr: false });

export default function Dashboard() {
    const [locations, setLocations] = useState<any[]>([]);

    useEffect(() => {
        // 1. İLK VERİYİ ÇEK (Query Service)
        const fetchInitialData = async () => {
            const res = await axios.get(`${process.env.NEXT_PUBLIC_QUERY_URL}/api/locations/latest`);
            setLocations(res.data);
        };
        fetchInitialData();

        // 2. CANLI VERİYİ DİNLE (Ingestion Service - /observe namespace, token gerekmez)
        const socket = io(
            `${process.env.NEXT_PUBLIC_INGESTION_URL || "http://localhost:3002"}/observe`,
            { transports: ['websocket', 'polling'] }
        );

        socket.on('location_update', (newData) => {
            setLocations(prev => {
                const index = prev.findIndex(l => l.userId === newData.userId);
                if (index !== -1) {
                    const updated = [...prev];
                    updated[index] = newData;
                    return updated;
                }
                return [...prev, newData];
            });
        });

        return () => { socket.disconnect(); };
    }, []);

    return (
        <div className="flex h-screen w-full bg-zinc-900 text-white">
            <div className="w-1/4 p-4 border-r border-zinc-700 overflow-y-auto">
                <h1 className="text-2xl font-bold mb-4">LogiTrack Canlı Panel</h1>
                {locations.map(loc => (
                    <div key={loc.userId} className="p-3 mb-2 bg-zinc-800 rounded">
                        <p className="font-mono text-sm">{loc.vehicleId}</p>
                        <p className="text-xs text-zinc-400">Lat: {loc.lat} | Lng: {loc.lng}</p>
                    </div>
                ))}
            </div>
            <div className="flex-1 relative">
                <Map locations={locations} />
            </div>
        </div>
    );
}