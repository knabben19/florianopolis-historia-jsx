import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapSection() {
  return (
    <section className="map-section">
      <h2>Mapa da Ilha</h2>
      <MapContainer center={[-27.5954, -48.5480]} zoom={12} style={{ height: "400px" }}>
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[-27.5954, -48.5480]}>
          <Popup>Centro de Florianópolis</Popup>
        </Marker>
      </MapContainer>
    </section>
  );
}