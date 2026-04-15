// ============================================================
// WanderLog — Stats Page
// ============================================================
import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { motion } from 'framer-motion';
import { Compass, Calendar, Camera, MapPin, TrendingUp, Award } from 'lucide-react';
import { TRIP_TYPES } from '../lib/helpers';
import styles from './Stats.module.css';

export default function Stats() {
  const { stats, loadStats } = useStore();

  useEffect(() => { loadStats(); }, []);

  if (!stats) return <div className={styles.loading}><div className={styles.spinner} /></div>;

  // Monthly distribution
  const monthlyTrips = Array(12).fill(0);
  stats.trips.forEach(t => {
    if (t.startDate) {
      const m = new Date(t.startDate).getMonth();
      monthlyTrips[m]++;
    }
  });
  const maxMonth = Math.max(...monthlyTrips, 1);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Trip type distribution
  const typeCount = {};
  stats.trips.forEach(t => {
    const type = t.type || 'other';
    typeCount[type] = (typeCount[type] || 0) + 1;
  });

  // Top locations
  const locationCount = {};
  stats.trips.forEach(t => {
    if (t.location) locationCount[t.location] = (locationCount[t.location] || 0) + 1;
  });
  const topLocations = Object.entries(locationCount).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const fadeUp = {
    hidden: { opacity: 0, y: 16 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.4 } }),
  };

  return (
    <div>
      <div className={styles.header}>
        <h1>Travel Statistics</h1>
        <p>Your journey at a glance</p>
      </div>

      {/* Overview cards */}
      <div className={styles.overviewGrid}>
        {[
          { icon: Compass, label: 'Total Trips', value: stats.totalTrips, color: '#e8a838', bg: 'rgba(232,168,56,0.12)' },
          { icon: Calendar, label: 'Days Traveled', value: stats.totalDays, color: '#5b9a6f', bg: 'rgba(91,154,111,0.12)' },
          { icon: Camera, label: 'Photos Taken', value: stats.totalPhotos, color: '#c05e3c', bg: 'rgba(192,94,60,0.12)' },
          { icon: MapPin, label: 'Places Visited', value: stats.totalLocations, color: '#6b8cae', bg: 'rgba(107,140,174,0.12)' },
          { icon: TrendingUp, label: 'Journal Entries', value: stats.totalEntries, color: '#e8a838', bg: 'rgba(232,168,56,0.12)' },
          { icon: Award, label: 'Avg Days/Trip', value: stats.totalTrips > 0 ? Math.round(stats.totalDays / stats.totalTrips) : 0, color: '#5b9a6f', bg: 'rgba(91,154,111,0.12)' },
        ].map((s, i) => (
          <motion.div key={s.label} className={styles.statCard} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
            <div className={styles.statIcon} style={{ background: s.bg, color: s.color }}><s.icon size={20} /></div>
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className={styles.chartsGrid}>
        {/* Monthly chart */}
        <motion.div className={styles.chartCard} initial="hidden" animate="visible" variants={fadeUp} custom={6}>
          <h3>Trips by Month</h3>
          <div className={styles.barChart}>
            {months.map((m, i) => (
              <div key={m} className={styles.barCol}>
                <span className={styles.barValue}>{monthlyTrips[i] || ''}</span>
                <div className={styles.bar} style={{ height: `${(monthlyTrips[i] / maxMonth) * 100}%` }} />
                <span className={styles.barLabel}>{m}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trip types */}
        <motion.div className={styles.chartCard} initial="hidden" animate="visible" variants={fadeUp} custom={7}>
          <h3>Trip Types</h3>
          <div className={styles.typeList}>
            {Object.entries(typeCount).map(([type, count]) => {
              const info = TRIP_TYPES[type] || TRIP_TYPES.other;
              const pct = Math.round((count / stats.totalTrips) * 100);
              return (
                <div key={type} className={styles.typeItem}>
                  <div className={styles.typeInfo}>
                    <span className={styles.typeEmoji}>{info.emoji}</span>
                    <span>{info.label}</span>
                    <span className={styles.typeCount}>{count}</span>
                  </div>
                  <div className={styles.typeBar}>
                    <div className={styles.typeBarFill} style={{ width: `${pct}%`, background: info.color }} />
                  </div>
                </div>
              );
            })}
            {Object.keys(typeCount).length === 0 && (
              <p className={styles.emptyText}>No trips yet</p>
            )}
          </div>
        </motion.div>

        {/* Top locations */}
        <motion.div className={styles.chartCard} initial="hidden" animate="visible" variants={fadeUp} custom={8}>
          <h3>Top Locations</h3>
          <div className={styles.locationList}>
            {topLocations.map(([loc, count], i) => (
              <div key={loc} className={styles.locationItem}>
                <span className={styles.locationRank}>#{i + 1}</span>
                <span className={styles.locationName}>{loc}</span>
                <span className={styles.locationCount}>{count} trip{count > 1 ? 's' : ''}</span>
              </div>
            ))}
            {topLocations.length === 0 && (
              <p className={styles.emptyText}>Add locations to your trips</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
