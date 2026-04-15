// ============================================================
// WanderLog — Map Explorer Page
// ============================================================
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { getAllTrips, getAllEntries } from '../lib/db';
import { TRIP_TYPES, formatDate } from '../lib/helpers';
import { MapPin } from 'lucide-react';
import styles from './MapExplorer.module.css';
import L from 'leaflet';

// Fix default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom amber marker
const amberIcon = new L.DivIcon({
  className: styles.customMarker,
  html: `<div style="width:28px;height:28px;border-radius:50%;background:var(--gradient-sunset);border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.4);"></div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

// Known locations with rough coords
const KNOWN_LOCATIONS = {
  'manali': [32.2396, 77.1887],
  'shimla': [31.1048, 77.1734],
  'rishikesh': [30.0869, 78.2676],
  'goa': [15.2993, 74.124],
  'jaipur': [26.9124, 75.7873],
  'delhi': [28.6139, 77.209],
  'mumbai': [19.076, 72.8777],
  'bangalore': [12.9716, 77.5946],
  'leh': [34.1526, 77.5771],
  'ladakh': [34.1526, 77.5771],
  'kerala': [10.8505, 76.2711],
  'varanasi': [25.3176, 83.0103],
  'udaipur': [24.5854, 73.7125],
  'darjeeling': [27.041, 88.2663],
  'hampta': [32.2396, 77.1887],
  'kasol': [32.0101, 77.3142],
  'mcleodganj': [32.2426, 76.3213],
  'spiti': [32.246, 78.035],
};

function guessCoords(location) {
  if (!location) return null;
  const lower = location.toLowerCase();
  for (const [key, coords] of Object.entries(KNOWN_LOCATIONS)) {
    if (lower.includes(key)) return coords;
  }
  return null;
}

export default function MapExplorer() {
  const navigate = useNavigate();
  const [markers, setMarkers] = useState([]);

  useEffect(() => {
    loadMarkers();
  }, []);

  const loadMarkers = async () => {
    const trips = await getAllTrips();
    const entries = await getAllEntries();

    const tripMarkers = trips
      .filter(t => t.location)
      .map(t => {
        const coords = guessCoords(t.location);
        if (!coords) return null;
        return { ...t, lat: coords[0], lng: coords[1], type: 'trip' };
      })
      .filter(Boolean);

    const entryMarkers = entries
      .filter(e => e.location)
      .map(e => {
        const coords = guessCoords(e.location);
        if (!coords) return null;
        return { ...e, lat: coords[0], lng: coords[1], type: 'entry' };
      })
      .filter(Boolean);

    setMarkers([...tripMarkers, ...entryMarkers]);
  };

  const center = markers.length > 0
    ? [markers[0].lat, markers[0].lng]
    : [20.5937, 78.9629]; // India center

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Map Explorer</h1>
        <p>{markers.length} location{markers.length !== 1 ? 's' : ''} pinned</p>
      </div>

      <div className={styles.mapWrapper}>
        <MapContainer
          center={center}
          zoom={markers.length > 0 ? 6 : 5}
          className={styles.map}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {markers.map((m, i) => (
            <Marker key={i} position={[m.lat, m.lng]} icon={amberIcon}>
              <Popup>
                <div className={styles.popup}>
                  <strong>{m.name || m.title || 'Entry'}</strong>
                  {m.location && <span><MapPin size={12} /> {m.location}</span>}
                  {m.startDate && <span>{formatDate(m.startDate, 'short')}</span>}
                  {m.type === 'trip' && m.id && (
                    <button onClick={() => navigate(`/app/trip/${m.id}`)}>View Trip →</button>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {markers.length === 0 && (
          <div className={styles.emptyOverlay}>
            <MapPin size={32} />
            <p>No locations yet. Add locations to your trips and entries to see them on the map.</p>
          </div>
        )}
      </div>
    </div>
  );
}
