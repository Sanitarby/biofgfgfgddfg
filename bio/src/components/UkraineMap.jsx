import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

export default function UkraineMap() {
  useEffect(() => {
    // Suppress localStorage errors in iframe contexts
    const originalLocalStorage = window.localStorage;
    try {
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });
    } catch (e) {
      // Ignore localStorage errors
    }
  }, []);

  return (
    <div className="w-full h-64 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
      <MapContainer
        center={[50.4501, 30.5234]}
        zoom={6}
        style={{ height: '100%', width: '100%', background: '#000' }}
        zoomControl={false}
        attributionControl={false}
        preferCanvas={true}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution=""
        />
        <Marker position={[50.4501, 30.5234]} />
      </MapContainer>
    </div>
  );
}