// ============================================================
// WanderLog — Dashboard Page (with Streak + Activity)
// ============================================================
import { useEffect, useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, MapPin, Calendar, Camera, Compass, X, Image as ImageIcon, Flame, TrendingUp, Clock } from 'lucide-react';
import { TRIP_TYPES, getCoverGradient, formatDate, daysBetween, formatRelative } from '../lib/helpers';
import { getAllEntries } from '../lib/db';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { trips, loading, loadTrips, createTrip } = useStore();
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: '', location: '', type: 'other', startDate: '', endDate: '', description: '' });
  const [recentEntries, setRecentEntries] = useState([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    loadTrips();
    loadRecentActivity();
  }, []);

  useEffect(() => {
    if (location.state?.openCreate) {
      setShowCreate(true);
      window.history.replaceState({}, '');
    }
  }, [location.state]);

  const loadRecentActivity = async () => {
    const entries = await getAllEntries();
    setRecentEntries(entries.slice(0, 5));

    // Calculate journaling streak
    const dates = [...new Set(entries.map(e => e.date).filter(Boolean))].sort().reverse();
    let currentStreak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < dates.length; i++) {
      const entryDate = new Date(dates[i]);
      entryDate.setHours(0, 0, 0, 0);
      const expected = new Date(today);
      expected.setDate(expected.getDate() - i);
      
      if (entryDate.getTime() === expected.getTime()) {
        currentStreak++;
      } else if (i === 0 && (today - entryDate) <= 86400000 * 2) {
        // Allow 1 day gap for the first check
        currentStreak++;
      } else {
        break;
      }
    }
    setStreak(currentStreak);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const id = await createTrip({ ...form, coverColor: getCoverGradient(form.name) });
    setShowCreate(false);
    setForm({ name: '', location: '', type: 'other', startDate: '', endDate: '', description: '' });
    navigate(`/app/trip/${id}`);
  };

  const totalEntries = useMemo(() => {
    return trips.reduce((s, t) => s + (t.entryCount || 0), 0) || recentEntries.length;
  }, [trips, recentEntries]);

  const stats = {
    trips: trips.length,
    days: trips.reduce((s, t) => s + daysBetween(t.startDate, t.endDate), 0),
  };

  return (
    <div>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Trips</h1>
          <p className={styles.subtitle}>Your travel memories, all in one place</p>
        </div>
        <button className={styles.createBtn} onClick={() => setShowCreate(true)}>
          <Plus size={18} /> New Trip
        </button>
      </div>

      {/* Stats Bar */}
      <div className={styles.statsBar}>
        {[
          { icon: Compass, label: 'Trips', value: stats.trips, color: 'var(--accent)' },
          { icon: Calendar, label: 'Days', value: stats.days, color: 'var(--tertiary)' },
          { icon: TrendingUp, label: 'Entries', value: totalEntries, color: 'var(--secondary)' },
          { icon: Flame, label: 'Streak', value: `${streak}🔥`, color: 'var(--warning)' },
        ].map((s) => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: `${s.color}20`, color: s.color }}>
              <s.icon size={18} />
            </div>
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      {recentEntries.length > 0 && (
        <div className={styles.activitySection}>
          <h2 className={styles.sectionTitle}>
            <Clock size={18} /> Recent Activity
          </h2>
          <div className={styles.activityList}>
            {recentEntries.map((entry) => {
              const trip = trips.find(t => t.id === entry.tripId);
              return (
                <motion.div
                  key={entry.id}
                  className={styles.activityItem}
                  onClick={() => navigate(`/app/trip/${entry.tripId}/entry/${entry.id}`)}
                  whileHover={{ x: 4 }}
                >
                  <div className={styles.activityDot} />
                  <div className={styles.activityContent}>
                    <div className={styles.activityTitle}>
                      {entry.mood && <span>{entry.mood}</span>}
                      <strong>{entry.title || 'Untitled'}</strong>
                    </div>
                    <div className={styles.activityMeta}>
                      {trip && <span>{trip.name}</span>}
                      <span>·</span>
                      <span>{formatRelative(entry.createdAt)}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Trip Grid */}
      <h2 className={styles.sectionTitle} style={{ marginTop: 32 }}>
        <Compass size={18} /> All Trips
      </h2>

      {loading ? (
        <div className={styles.loading}>
          <div className={styles.spinner} />
        </div>
      ) : trips.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}><Compass size={36} /></div>
          <h3>No trips yet</h3>
          <p>Create your first trip and start journaling your adventures.</p>
          <button className={styles.createBtn} onClick={() => setShowCreate(true)}>
            <Plus size={18} /> Create First Trip
          </button>
        </div>
      ) : (
        <div className={styles.tripGrid}>
          {trips.map((trip, i) => {
            const budget = (trip.budget || []).reduce((s, b) => s + (b.amount || 0), 0);
            return (
              <motion.div
                key={trip.id}
                className={styles.tripCard}
                onClick={() => navigate(`/app/trip/${trip.id}`)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
              >
                <div className={styles.tripCover} style={{ background: trip.coverColor || getCoverGradient(trip.id) }}>
                  {trip.coverUrl && <img src={trip.coverUrl} alt="" className={styles.tripCoverImg} />}
                  <div className={styles.tripTypeBadge}>
                    {TRIP_TYPES[trip.type]?.emoji || '✈️'} {TRIP_TYPES[trip.type]?.label || 'Travel'}
                  </div>
                  {trip.entryCount > 0 && (
                    <div className={styles.tripPhotoCount}>
                      <TrendingUp size={12} /> {trip.entryCount} entries
                    </div>
                  )}
                </div>
                <div className={styles.tripBody}>
                  <h3 className={styles.tripTitle}>{trip.name}</h3>
                  {trip.location && (
                    <div className={styles.tripLocation}>
                      <MapPin size={14} /> {trip.location}
                    </div>
                  )}
                  <div className={styles.tripFooter}>
                    <div className={styles.tripDates}>
                      <Calendar size={12} />
                      {trip.startDate ? formatDate(trip.startDate, 'short') : 'No dates'}
                      {trip.endDate && ` — ${formatDate(trip.endDate, 'short')}`}
                    </div>
                    {budget > 0 && (
                      <div className={styles.tripBudget}>₹{budget.toLocaleString('en-IN')}</div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Create Trip Modal */}
      <AnimatePresence>
        {showCreate && (
          <motion.div
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCreate(false)}
          >
            <motion.div
              className={styles.modal}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              onClick={e => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                <h2>New Trip</h2>
                <button className={styles.modalClose} onClick={() => setShowCreate(false)}><X size={20} /></button>
              </div>
              <form onSubmit={handleCreate} className={styles.modalBody}>
                <div className={styles.field}>
                  <label>Trip Name *</label>
                  <input
                    className={styles.input}
                    placeholder="e.g. Hampta Pass Trek"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    autoFocus
                  />
                </div>
                <div className={styles.field}>
                  <label>Location</label>
                  <input
                    className={styles.input}
                    placeholder="e.g. Manali, Himachal Pradesh"
                    value={form.location}
                    onChange={e => setForm({ ...form, location: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Trip Type</label>
                  <select
                    className={styles.select}
                    value={form.type}
                    onChange={e => setForm({ ...form, type: e.target.value })}
                  >
                    {Object.entries(TRIP_TYPES).map(([k, v]) => (
                      <option key={k} value={k}>{v.emoji} {v.label}</option>
                    ))}
                  </select>
                </div>
                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label>Start Date</label>
                    <input type="date" className={styles.input} value={form.startDate}
                      onChange={e => setForm({ ...form, startDate: e.target.value })} />
                  </div>
                  <div className={styles.field}>
                    <label>End Date</label>
                    <input type="date" className={styles.input} value={form.endDate}
                      onChange={e => setForm({ ...form, endDate: e.target.value })} />
                  </div>
                </div>
                <div className={styles.field}>
                  <label>Description</label>
                  <textarea
                    className={styles.textarea}
                    placeholder="A few words about this trip..."
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className={styles.modalFooter}>
                  <button type="button" className={styles.btnGhost} onClick={() => setShowCreate(false)}>Cancel</button>
                  <button type="submit" className={styles.btnPrimary}>Create Trip</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB on mobile */}
      <button className={styles.fab} onClick={() => setShowCreate(true)}>
        <Plus size={24} />
      </button>
    </div>
  );
}
