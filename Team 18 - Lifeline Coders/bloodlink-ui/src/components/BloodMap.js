import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";

function BloodMap() {
  const [position, setPosition] = useState([18.5204, 73.8567]); // Pune default

  // Get Live Location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setPosition([
        pos.coords.latitude,
        pos.coords.longitude,
      ]);
    });
  }, []);

  const hospitals = [
    { name: "City Hospital", pos: [18.5204, 73.8567], blood: "O+" },
    { name: "Apollo Clinic", pos: [18.5314, 73.8446], blood: "A+" },
    { name: "Care Hospital", pos: [18.5100, 73.8700], blood: "B-" },
  ];

  return (
    <MapContainer center={position} zoom={13} className="h-[500px] w-full rounded-xl">
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* User Location */}
      <Marker position={position}>
        <Popup>You are here 📍</Popup>
      </Marker>

      {/* Hospital Markers */}
      {hospitals.map((h, i) => (
        <Marker key={i} position={h.pos}>
          <Popup>
            <strong>{h.name}</strong>
            <br />
            Blood Available: {h.blood}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default BloodMap;