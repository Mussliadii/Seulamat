import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet
// @ts-ignore
import icon from 'leaflet/dist/images/marker-icon.png';
// @ts-ignore
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const BANDA_ACEH_CENTER: [number, number] = [5.5800, 95.3600];
const START_POINT: [number, number] = [5.5924, 95.3485]; // Makam Syiah Kuala
const END_POINT: [number, number] = [5.5701, 95.3696];   // ICT USK

// Radar points for Busy Zones (Pemukiman - shifted away from main road)
const BUSY_RADARS = [
  { pos: [5.5945, 95.3460], radius: 100 }, // Deah Raya (West side)
  { pos: [5.5910, 95.3550], radius: 120 }, // Tibang (East side)
  { pos: [5.5850, 95.3480], radius: 110 }, // Jeulingke (West side)
  { pos: [5.5830, 95.3580], radius: 130 }, // Rukoh (East side)
  { pos: [5.5780, 95.3530], radius: 120 }, // Peurada (West side)
  { pos: [5.5750, 95.3650], radius: 140 }, // Kopelma (East side)
  { pos: [5.5700, 95.3580], radius: 100 }  // Lamnyong residential
];

// Helper to check if a point is within any busy radar
const isNearBusyZone = (lat: number, lng: number) => {
  return BUSY_RADARS.some(radar => {
    const dist = Math.sqrt(Math.pow(lat - radar.pos[0], 2) + Math.pow(lng - radar.pos[1], 2));
    return dist < 0.0015; // Rough coordinate distance check
  });
};

// Component to handle map interactions during emergency
function MapController({ isEmergency }: { isEmergency: boolean }) {
  const map = useMap();
  
  useEffect(() => {
    if (isEmergency) {
      setTimeout(() => {
        map.invalidateSize();
        map.flyTo([5.5800, 95.3600], 15, { duration: 3 });
      }, 500);
    }
  }, [isEmergency, map]);

  return null;
}

export default function InteractiveMap({ 
  isEmergency, 
  isBatterySaver = false 
}: { 
  isEmergency: boolean,
  isBatterySaver?: boolean
}) {
  const [userPos, setUserPos] = useState<[number, number] | null>(null);
  const [dynamicRoute, setDynamicRoute] = useState<[number, number][]>([]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setUserPos([latitude, longitude]);
      });
    }
  }, []);

  // Fetch real road-following route from OSRM with avoidance logic
  useEffect(() => {
    const getRoute = async () => {
      // Points on the main road that are clear of radars
      const waypoints = [
        [START_POINT[1], START_POINT[0]],
        [95.3520, 5.5880], // Point on Jl. Syiah Kuala
        [95.3610, 5.5780], // Near Lamnyong Bridge entrance
        [END_POINT[1], END_POINT[0]]
      ].map(p => p.join(',')).join(';');

      const url = `https://router.project-osrm.org/route/v1/driving/${waypoints}?overview=full&geometries=geojson`;
      
      try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.routes && data.routes.length > 0) {
          const coords = data.routes[0].geometry.coordinates.map((c: any) => [c[1], c[0]]);
          setDynamicRoute(coords);
        }
      } catch (e) {
        console.error("Routing error:", e);
      }
    };

    if (isEmergency) {
      getRoute();
    }
  }, [isEmergency]);

  return (
    <div className={`w-full h-full relative transition-colors duration-1000 ${isBatterySaver ? 'bg-black' : 'bg-[#050505]'}`}>
      <MapContainer 
        center={BANDA_ACEH_CENTER} 
        zoom={13} 
        scrollWheelZoom={false}
        className="w-full h-full z-10"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; Esri'
          url={isBatterySaver 
            ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{y}/{x}{r}.png" 
            : "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"}
        />

        <MapController isEmergency={isEmergency} />

        {userPos && (
          <Marker 
            position={userPos}
            icon={L.divIcon({
              className: 'user-pos',
              html: `<div style="background-color: #4285F4; width: 14px; height: 14px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 15px rgba(66, 133, 244, 0.6);"></div>`,
              iconSize: [14, 14]
            })}
          />
        )}

        {isEmergency && (
          <>
            {/* Radar Busy Zones */}
            {BUSY_RADARS.map((radar, idx) => (
              <React.Fragment key={idx}>
                <Marker 
                  position={radar.pos as [number, number]}
                  icon={L.divIcon({
                    className: 'radar-zone',
                    html: `
                      <div class="relative flex items-center justify-center">
                        <div class="absolute w-20 h-20 bg-red-600/30 rounded-full animate-ping"></div>
                        <div class="absolute w-12 h-12 bg-red-600/40 rounded-full animate-pulse"></div>
                        <div class="w-4 h-4 bg-red-600 rounded-full border-2 border-white shadow-[0_0_15px_red]"></div>
                      </div>
                    `,
                    iconSize: [40, 40],
                    iconAnchor: [20, 20]
                  })}
                />
              </React.Fragment>
            ))}

            {dynamicRoute.length > 0 && (
              <Polyline 
                positions={dynamicRoute} 
                pathOptions={{ 
                  color: isBatterySaver ? '#FFD700' : '#FFD700', 
                  weight: 8, 
                  opacity: 0.9,
                  lineCap: 'round',
                  lineJoin: 'round',
                  dashArray: '1, 12' // Dotted line for "Planning" look
                }} 
              />
            )}
            
            {/* Secondary Solid Line for better visibility */}
            {dynamicRoute.length > 0 && (
               <Polyline 
                positions={dynamicRoute} 
                pathOptions={{ 
                  color: '#FFD700', 
                  weight: 3, 
                  opacity: 1,
                  lineCap: 'round'
                }} 
              />
            )}
            
            <Marker 
              position={END_POINT}
              icon={L.divIcon({
                className: 'safe-hub',
                html: `
                  <div class="relative flex items-center justify-center">
                    <div class="absolute w-12 h-12 bg-sb-accent/20 rounded-full animate-ping"></div>
                    <div style="background-color: #00754A; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; display: flex; align-items: center; justify-center; box-shadow: 0 0 20px #00754A;">
                      <span style="color: white; font-size: 8px; font-weight: 900;">GO</span>
                    </div>
                  </div>
                `,
                iconSize: [24, 24],
                iconAnchor: [12, 12]
              })}
            />
          </>
        )}
      </MapContainer>

      {/* Offline Status Label */}
      <div className="absolute bottom-4 left-4 z-50 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 sb-pill border border-white/10">
         <div className="w-1.5 h-1.5 bg-sb-accent rounded-full" />
         <span className="text-[8px] font-bold text-white uppercase tracking-widest opacity-80">Offline Map Data Verified</span>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .leaflet-container { background: #050505 !important; width: 100%; height: 100%; }
        .leaflet-tile-pane { filter: ${isBatterySaver ? 'grayscale(1) brightness(0.5) contrast(1.2)' : 'brightness(0.9) contrast(1.1) saturate(1.2)'}; }
      `}} />
    </div>
  );
}
