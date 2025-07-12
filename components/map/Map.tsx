"use client"; // Important! React Leaflet uses the DOM, so it must be a Client Component

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix the default marker icon issue in Next.js
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix Leaflet’s default icon path
const DefaultIcon = L.icon({
    iconUrl: icon.src ?? icon,
    shadowUrl: iconShadow.src ?? iconShadow,
});

L.Marker.prototype.options.icon = DefaultIcon;

export default function Map() {
    return (
        <div className=" rounded-md overflow-hidden p-16 bg-black ">
            <div className='h-[400px] w-[70%] mx-auto'>
                <MapContainer
                    center={[27.7172, 85.3240]}
                    zoom={13}
                    scrollWheelZoom={false}
                    style={{ height: "100%", width: "100%" }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={[27.7172, 85.3240]}>
                        <Popup>
                            We are here! <br /> Kathmandu, Nepal.
                        </Popup>
                    </Marker>
                </MapContainer>
            </div>
        </div>
    );
}
