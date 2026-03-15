"use client";
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useEffect } from 'react';

// İkonların düzgün görünmesi için küçük bir ayar
const icon = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

export default function Map({ locations }: { locations: any[] }) {
    const center = { lat: 37.8300, lng: 30.5250 }; // Isparta / SDÜ

    return (
        <MapContainer center={center} zoom={13} style={{ height: "100%", width: "100%" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            
            {locations.map((loc) => (
                <Marker key={loc.userId} position={[loc.lat, loc.lng]} icon={icon}>
                    <Popup>
                        <b>Araç ID:</b> {loc.userId} <br />
                        <b>Plaka:</b> {loc.vehicleId}
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}