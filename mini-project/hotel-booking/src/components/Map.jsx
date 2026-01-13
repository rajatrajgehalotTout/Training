import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import customIcon from "../leafletfix.js";

export default function Map({ coordinates }) {
  return (
    <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-lg border border-gray-200">
      <MapContainer
        center={coordinates}
        zoom={13}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={coordinates} icon={customIcon}>
          <Popup>Delhi, India 🇮🇳</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
