// ============================================================
// WanderLog — Dexie.js Database Layer
// ============================================================
import Dexie from 'dexie';

export const db = new Dexie('wanderlog');

db.version(1).stores({
  trips: 'id, createdAt, startDate, type',
  entries: 'id, tripId, date, createdAt',
  photos: 'id, entryId, tripId, createdAt',
});

// ── Trip operations ────────────────────────────────────────

export async function getAllTrips() {
  return db.trips.orderBy('createdAt').reverse().toArray();
}

export async function getTrip(id) {
  return db.trips.get(id);
}

export async function saveTrip(trip) {
  trip.updatedAt = new Date().toISOString();
  if (!trip.createdAt) trip.createdAt = new Date().toISOString();
  return db.trips.put(trip);
}

export async function deleteTrip(id) {
  await db.entries.where('tripId').equals(id).delete();
  await db.photos.where('tripId').equals(id).delete();
  return db.trips.delete(id);
}

// ── Entry operations ───────────────────────────────────────

export async function getEntriesByTrip(tripId) {
  return db.entries.where('tripId').equals(tripId).sortBy('date');
}

export async function getEntry(id) {
  return db.entries.get(id);
}

export async function getAllEntries() {
  return db.entries.orderBy('date').reverse().toArray();
}

export async function saveEntry(entry) {
  entry.updatedAt = new Date().toISOString();
  if (!entry.createdAt) entry.createdAt = new Date().toISOString();
  return db.entries.put(entry);
}

export async function deleteEntry(id) {
  await db.photos.where('entryId').equals(id).delete();
  return db.entries.delete(id);
}

// ── Photo operations ───────────────────────────────────────

export async function getPhotosByEntry(entryId) {
  return db.photos.where('entryId').equals(entryId).toArray();
}

export async function getPhotosByTrip(tripId) {
  return db.photos.where('tripId').equals(tripId).toArray();
}

export async function getAllPhotos() {
  return db.photos.toArray();
}

export async function savePhoto(photo) {
  if (!photo.createdAt) photo.createdAt = new Date().toISOString();
  return db.photos.put(photo);
}

export async function deletePhoto(id) {
  return db.photos.delete(id);
}

// ── Stats ──────────────────────────────────────────────────

export async function getStats() {
  const [trips, entries, photos] = await Promise.all([
    db.trips.toArray(),
    db.entries.toArray(),
    db.photos.count(),
  ]);

  const locations = new Set(trips.map(t => t.location).filter(Boolean));
  const totalDays = trips.reduce((sum, t) => {
    if (t.startDate && t.endDate) {
      return sum + Math.max(Math.ceil((new Date(t.endDate) - new Date(t.startDate)) / 86400000), 1);
    }
    return sum;
  }, 0);

  return { totalTrips: trips.length, totalEntries: entries.length, totalPhotos: photos, totalLocations: locations.size, totalDays, trips, entries };
}

// ── Export/Import ──────────────────────────────────────────

export async function exportAllData() {
  const [trips, entries, photos] = await Promise.all([
    db.trips.toArray(),
    db.entries.toArray(),
    db.photos.toArray(),
  ]);

  const photosExport = await Promise.all(photos.map(async (p) => {
    if (p.blob instanceof Blob) {
      const base64 = await new Promise(res => {
        const r = new FileReader();
        r.onload = () => res(r.result);
        r.readAsDataURL(p.blob);
      });
      return { ...p, blob: base64, _b64: true };
    }
    return p;
  }));

  return JSON.stringify({ trips, entries, photos: photosExport, v: 1, at: new Date().toISOString() });
}

export async function importData(jsonStr) {
  const data = JSON.parse(jsonStr);
  await db.transaction('rw', db.trips, db.entries, db.photos, async () => {
    if (data.trips) await db.trips.bulkPut(data.trips);
    if (data.entries) await db.entries.bulkPut(data.entries);
    if (data.photos) {
      for (const p of data.photos) {
        if (p._b64 && typeof p.blob === 'string') {
          const res = await fetch(p.blob);
          p.blob = await res.blob();
          delete p._b64;
        }
      }
      await db.photos.bulkPut(data.photos);
    }
  });
}

export async function clearAllData() {
  await db.transaction('rw', db.trips, db.entries, db.photos, async () => {
    await db.trips.clear();
    await db.entries.clear();
    await db.photos.clear();
  });
}
