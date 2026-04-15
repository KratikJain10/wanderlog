// ============================================================
// WanderLog — Zustand Store
// ============================================================
import { create } from 'zustand';
import * as DB from '../lib/db';

export const useStore = create((set, get) => ({
  // ── State ────────────────────────────────────────────────
  trips: [],
  currentTrip: null,
  entries: [],
  photos: [],
  stats: null,
  loading: true,
  sidebarOpen: false,
  toast: null,

  // ── Actions ──────────────────────────────────────────────

  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  showToast: (message, type = 'info') => {
    set({ toast: { message, type, id: Date.now() } });
    setTimeout(() => set({ toast: null }), 3500);
  },

  // Trips
  loadTrips: async () => {
    set({ loading: true });
    const trips = await DB.getAllTrips();
    set({ trips, loading: false });
  },

  loadTrip: async (id) => {
    set({ loading: true });
    const [trip, entries, photos] = await Promise.all([
      DB.getTrip(id),
      DB.getEntriesByTrip(id),
      DB.getPhotosByTrip(id),
    ]);
    set({ currentTrip: trip, entries, photos, loading: false });
  },

  createTrip: async (trip) => {
    trip.id = crypto.randomUUID();
    await DB.saveTrip(trip);
    await get().loadTrips();
    get().showToast('Trip created!', 'success');
    return trip.id;
  },

  updateTrip: async (trip) => {
    await DB.saveTrip(trip);
    set({ currentTrip: trip });
    await get().loadTrips();
    get().showToast('Trip updated', 'success');
  },

  removeTrip: async (id) => {
    await DB.deleteTrip(id);
    await get().loadTrips();
    get().showToast('Trip deleted', 'info');
  },

  // Entries
  createEntry: async (entry) => {
    entry.id = crypto.randomUUID();
    await DB.saveEntry(entry);
    if (entry.tripId) await get().loadTrip(entry.tripId);
    get().showToast('Entry saved!', 'success');
    return entry.id;
  },

  updateEntry: async (entry) => {
    await DB.saveEntry(entry);
    if (entry.tripId) await get().loadTrip(entry.tripId);
    get().showToast('Entry updated', 'success');
  },

  removeEntry: async (id, tripId) => {
    await DB.deleteEntry(id);
    if (tripId) await get().loadTrip(tripId);
    get().showToast('Entry deleted', 'info');
  },

  // Photos
  addPhoto: async (photo) => {
    photo.id = crypto.randomUUID();
    await DB.savePhoto(photo);
    return photo.id;
  },

  removePhoto: async (id) => {
    await DB.deletePhoto(id);
  },

  // Stats
  loadStats: async () => {
    const stats = await DB.getStats();
    set({ stats });
  },

  // Data management
  exportData: async () => {
    const json = await DB.exportAllData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wanderlog-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    get().showToast('Data exported!', 'success');
  },

  importData: async (file) => {
    const text = await file.text();
    await DB.importData(text);
    await get().loadTrips();
    get().showToast('Data imported!', 'success');
  },

  clearData: async () => {
    await DB.clearAllData();
    set({ trips: [], currentTrip: null, entries: [], photos: [], stats: null });
    get().showToast('All data cleared', 'info');
  },
}));
