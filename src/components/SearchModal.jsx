// ============================================================
// WanderLog — Global Search Modal (⌘K)
// ============================================================
import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, FileText, MapPin, X, ArrowRight } from 'lucide-react';
import { getAllTrips, getAllEntries } from '../lib/db';
import { TRIP_TYPES, formatDate } from '../lib/helpers';
import styles from './SearchModal.module.css';

export default function SearchModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const inputRef = useRef();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ trips: [], entries: [] });
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [allTrips, setAllTrips] = useState([]);
  const [allEntries, setAllEntries] = useState([]);

  useEffect(() => {
    if (isOpen) {
      loadData();
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const loadData = async () => {
    const [trips, entries] = await Promise.all([getAllTrips(), getAllEntries()]);
    setAllTrips(trips);
    setAllEntries(entries);
  };

  useEffect(() => {
    if (!query.trim()) {
      setResults({ trips: allTrips.slice(0, 4), entries: [] });
      setSelectedIdx(0);
      return;
    }

    const q = query.toLowerCase();
    const trips = allTrips.filter(t =>
      t.name?.toLowerCase().includes(q) ||
      t.location?.toLowerCase().includes(q) ||
      t.description?.toLowerCase().includes(q)
    ).slice(0, 5);

    const entries = allEntries.filter(e =>
      e.title?.toLowerCase().includes(q) ||
      e.content?.toLowerCase().includes(q) ||
      e.location?.toLowerCase().includes(q) ||
      e.tags?.some(t => t.toLowerCase().includes(q))
    ).slice(0, 5);

    setResults({ trips, entries });
    setSelectedIdx(0);
  }, [query, allTrips, allEntries]);

  const allResults = [
    ...results.trips.map(t => ({ type: 'trip', data: t })),
    ...results.entries.map(e => ({ type: 'entry', data: e })),
  ];

  const handleSelect = useCallback((item) => {
    if (item.type === 'trip') {
      navigate(`/app/trip/${item.data.id}`);
    } else {
      navigate(`/app/trip/${item.data.tripId}/entry/${item.data.id}`);
    }
    onClose();
  }, [navigate, onClose]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx(i => Math.min(i + 1, allResults.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && allResults[selectedIdx]) {
      handleSelect(allResults[selectedIdx]);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className={styles.backdrop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className={styles.modal}
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          onClick={e => e.stopPropagation()}
        >
          <div className={styles.inputRow}>
            <Search size={20} className={styles.searchIcon} />
            <input
              ref={inputRef}
              className={styles.input}
              placeholder="Search trips, entries, locations…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <kbd className={styles.escKey}>ESC</kbd>
          </div>

          <div className={styles.results}>
            {allResults.length === 0 && query.trim() && (
              <div className={styles.noResults}>
                <p>No results for "{query}"</p>
              </div>
            )}

            {results.trips.length > 0 && (
              <div className={styles.group}>
                <div className={styles.groupLabel}>Trips</div>
                {results.trips.map((trip, i) => {
                  const globalIdx = i;
                  const type = TRIP_TYPES[trip.type] || TRIP_TYPES.other;
                  return (
                    <div
                      key={trip.id}
                      className={`${styles.result} ${selectedIdx === globalIdx ? styles.resultActive : ''}`}
                      onClick={() => handleSelect({ type: 'trip', data: trip })}
                      onMouseEnter={() => setSelectedIdx(globalIdx)}
                    >
                      <span className={styles.resultIcon}>{type.emoji}</span>
                      <div className={styles.resultInfo}>
                        <span className={styles.resultTitle}>{trip.name}</span>
                        <span className={styles.resultMeta}>
                          {trip.location && <><MapPin size={11} /> {trip.location}</>}
                          {trip.startDate && <> · {formatDate(trip.startDate, 'short')}</>}
                        </span>
                      </div>
                      <ArrowRight size={14} className={styles.resultArrow} />
                    </div>
                  );
                })}
              </div>
            )}

            {results.entries.length > 0 && (
              <div className={styles.group}>
                <div className={styles.groupLabel}>Entries</div>
                {results.entries.map((entry, i) => {
                  const globalIdx = results.trips.length + i;
                  return (
                    <div
                      key={entry.id}
                      className={`${styles.result} ${selectedIdx === globalIdx ? styles.resultActive : ''}`}
                      onClick={() => handleSelect({ type: 'entry', data: entry })}
                      onMouseEnter={() => setSelectedIdx(globalIdx)}
                    >
                      <span className={styles.resultIcon}><FileText size={16} /></span>
                      <div className={styles.resultInfo}>
                        <span className={styles.resultTitle}>{entry.title || 'Untitled'}</span>
                        <span className={styles.resultMeta}>
                          {entry.mood && <>{entry.mood} </>}
                          {entry.date && formatDate(entry.date, 'short')}
                          {entry.location && <> · {entry.location}</>}
                        </span>
                      </div>
                      <ArrowRight size={14} className={styles.resultArrow} />
                    </div>
                  );
                })}
              </div>
            )}

            {!query.trim() && allResults.length > 0 && (
              <div className={styles.hint}>Start typing to search across all your trips and entries</div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
