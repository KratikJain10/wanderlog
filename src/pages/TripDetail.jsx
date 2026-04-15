// ============================================================
// WanderLog — Trip Detail Page (with Budget + Share)
// ============================================================
import { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Plus, MapPin, Calendar, Edit3, Trash2,
  Image as ImageIcon, Clock, X, ChevronRight, Share2, Copy, Check
} from 'lucide-react';
import { TRIP_TYPES, getCoverGradient, formatDate, daysBetween, MOODS } from '../lib/helpers';
import BudgetTracker from '../components/BudgetTracker';
import styles from './TripDetail.module.css';

export default function TripDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentTrip, entries, photos, loading, loadTrip, removeTrip, updateTrip, showToast } = useStore();
  const [activeTab, setActiveTab] = useState('entries');
  const [showDelete, setShowDelete] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [copied, setCopied] = useState(false);

  useEffect(() => { loadTrip(id); }, [id]);

  useEffect(() => {
    if (currentTrip) setEditForm({ ...currentTrip });
  }, [currentTrip]);

  const photoUrls = useMemo(() => {
    return photos.map(p => p.blob ? URL.createObjectURL(p.blob) : null).filter(Boolean);
  }, [photos]);

  if (loading || !currentTrip) {
    return <div className={styles.loading}><div className={styles.spinner} /></div>;
  }

  const trip = currentTrip;
  const tripType = TRIP_TYPES[trip.type] || TRIP_TYPES.other;
  const days = daysBetween(trip.startDate, trip.endDate);

  const handleDelete = async () => {
    await removeTrip(trip.id);
    navigate('/app');
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    await updateTrip(editForm);
    setShowEdit(false);
  };

  const handleBudgetChange = async (newBudget) => {
    const updated = { ...trip, budget: newBudget };
    await updateTrip(updated);
  };

  // Share trip as formatted text
  const handleShare = async () => {
    const totalBudget = (trip.budget || []).reduce((s, b) => s + (b.amount || 0), 0);
    const text = [
      `🗺️ ${trip.name}`,
      trip.location ? `📍 ${trip.location}` : '',
      trip.startDate ? `📅 ${formatDate(trip.startDate, 'short')} — ${formatDate(trip.endDate, 'short')} (${days} days)` : '',
      trip.type ? `🏷️ ${tripType.emoji} ${tripType.label}` : '',
      trip.description ? `\n${trip.description}` : '',
      entries.length > 0 ? `\n📝 ${entries.length} journal entries` : '',
      photos.length > 0 ? `📸 ${photos.length} photos` : '',
      totalBudget > 0 ? `💰 Budget: ₹${totalBudget.toLocaleString('en-IN')}` : '',
      entries.length > 0 ? '\n--- Journal Highlights ---' : '',
      ...entries.slice(0, 3).map(e =>
        `\n📖 ${e.title || 'Entry'} ${e.mood || ''}\n${(e.content || '').slice(0, 120)}${(e.content || '').length > 120 ? '…' : ''}`
      ),
      '\n\n— Shared from WanderLog 🌍',
    ].filter(Boolean).join('\n');

    try {
      if (navigator.share) {
        await navigator.share({ title: trip.name, text });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        showToast('Trip copied to clipboard!', 'success');
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      showToast('Trip copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Word count for all entries
  const totalWords = entries.reduce((sum, e) => sum + ((e.content || '').split(/\s+/).filter(Boolean).length), 0);
  const readingTime = Math.max(1, Math.round(totalWords / 200));

  return (
    <div>
      {/* Hero */}
      <div className={styles.hero} style={{ background: trip.coverColor || getCoverGradient(trip.id) }}>
        {trip.coverUrl && <img src={trip.coverUrl} alt="" className={styles.heroImg} />}
        <div className={styles.heroOverlay} />
        <button className={styles.backBtn} onClick={() => navigate('/app')}>
          <ArrowLeft size={20} />
        </button>
        <div className={styles.heroActions}>
          <button className={styles.actionBtn} onClick={handleShare} title="Share trip">
            {copied ? <Check size={16} /> : <Share2 size={16} />}
          </button>
          <button className={styles.actionBtn} onClick={() => setShowEdit(true)}><Edit3 size={16} /></button>
          <button className={styles.actionBtn} onClick={() => setShowDelete(true)}><Trash2 size={16} /></button>
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>{tripType.emoji} {tripType.label}</div>
          <h1 className={styles.heroTitle}>{trip.name}</h1>
          <div className={styles.heroMeta}>
            {trip.location && <span><MapPin size={14} /> {trip.location}</span>}
            {trip.startDate && <span><Calendar size={14} /> {formatDate(trip.startDate, 'short')} — {formatDate(trip.endDate, 'short')}</span>}
            {days > 0 && <span><Clock size={14} /> {days} day{days > 1 ? 's' : ''}</span>}
          </div>
        </div>
      </div>

      {trip.description && <p className={styles.description}>{trip.description}</p>}

      {/* Quick Stats */}
      <div className={styles.quickStats}>
        <div className={styles.qStat}><strong>{entries.length}</strong> entries</div>
        <div className={styles.qStat}><strong>{photos.length}</strong> photos</div>
        <div className={styles.qStat}><strong>{days}</strong> days</div>
        <div className={styles.qStat}><strong>{totalWords.toLocaleString()}</strong> words</div>
        <div className={styles.qStat}><strong>{readingTime}</strong> min read</div>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        {['entries', 'photos', 'budget'].map(t => (
          <button
            key={t}
            className={`${styles.tab} ${activeTab === t ? styles.tabActive : ''}`}
            onClick={() => setActiveTab(t)}
          >
            {t === 'entries' ? 'Journal' : t === 'photos' ? 'Photos' : 'Budget'}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'entries' ? (
        <div className={styles.entries}>
          {entries.length === 0 ? (
            <div className={styles.empty}>
              <p>No entries yet. Start journaling!</p>
              <button className={styles.addEntryBtn} onClick={() => navigate(`/app/trip/${id}/entry/new`)}>
                <Plus size={16} /> Add Entry
              </button>
            </div>
          ) : (
            <div className={styles.timeline}>
              {entries.map((entry, i) => {
                const wordCount = (entry.content || '').split(/\s+/).filter(Boolean).length;
                return (
                  <motion.div
                    key={entry.id}
                    className={styles.entryCard}
                    onClick={() => navigate(`/app/trip/${id}/entry/${entry.id}`)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className={styles.timelineDot} />
                    <div className={styles.entryDate}>{formatDate(entry.date, 'long')}</div>
                    <div className={styles.entryHeader}>
                      <h3>{entry.title || 'Untitled Entry'}</h3>
                      {entry.mood && <span className={styles.entryMood}>{entry.mood}</span>}
                    </div>
                    {entry.content && <p className={styles.entryText}>{entry.content.slice(0, 180)}{entry.content.length > 180 ? '…' : ''}</p>}
                    <div className={styles.entryFooter}>
                      {entry.location && (
                        <span className={styles.entryLocation}><MapPin size={12} /> {entry.location}</span>
                      )}
                      <span className={styles.entryWordCount}>{wordCount} words</span>
                      {entry.tags && entry.tags.length > 0 && (
                        <span className={styles.entryTags}>
                          {entry.tags.slice(0, 3).map(t => <span key={t} className={styles.tag}>#{t}</span>)}
                        </span>
                      )}
                    </div>
                    <ChevronRight size={16} className={styles.entryArrow} />
                  </motion.div>
                );
              })}
            </div>
          )}
          <button className={styles.addEntryBtnFloat} onClick={() => navigate(`/app/trip/${id}/entry/new`)}>
            <Plus size={20} /> New Entry
          </button>
        </div>
      ) : activeTab === 'photos' ? (
        <div className={styles.photoGrid}>
          {photoUrls.length === 0 ? (
            <div className={styles.empty}><p>No photos yet. Add entries with photos!</p></div>
          ) : (
            photoUrls.map((url, i) => (
              <motion.div
                key={i}
                className={styles.photoItem}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
              >
                <img src={url} alt="" />
              </motion.div>
            ))
          )}
        </div>
      ) : (
        <BudgetTracker budget={trip.budget || []} onChange={handleBudgetChange} />
      )}

      {/* Delete confirmation modal */}
      <AnimatePresence>
        {showDelete && (
          <motion.div className={styles.modalBackdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowDelete(false)}>
            <motion.div className={styles.modal} initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onClick={e => e.stopPropagation()}>
              <h3>Delete "{trip.name}"?</h3>
              <p className={styles.deleteText}>This will permanently delete the trip, all entries, and photos. This cannot be undone.</p>
              <div className={styles.modalActions}>
                <button className={styles.btnGhost} onClick={() => setShowDelete(false)}>Cancel</button>
                <button className={styles.btnDanger} onClick={handleDelete}>Delete Trip</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit modal */}
      <AnimatePresence>
        {showEdit && (
          <motion.div className={styles.modalBackdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowEdit(false)}>
            <motion.div className={styles.modalLg} initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onClick={e => e.stopPropagation()}>
              <div className={styles.modalHeader}><h2>Edit Trip</h2><button onClick={() => setShowEdit(false)}><X size={20} /></button></div>
              <form onSubmit={handleEdit} className={styles.modalBody}>
                <div className={styles.field}><label>Name</label>
                  <input className={styles.input} value={editForm.name || ''} onChange={e => setEditForm({...editForm, name: e.target.value})} /></div>
                <div className={styles.field}><label>Location</label>
                  <input className={styles.input} value={editForm.location || ''} onChange={e => setEditForm({...editForm, location: e.target.value})} /></div>
                <div className={styles.field}><label>Description</label>
                  <textarea className={styles.textarea} rows={3} value={editForm.description || ''} onChange={e => setEditForm({...editForm, description: e.target.value})} /></div>
                <div className={styles.modalActions}>
                  <button type="button" className={styles.btnGhost} onClick={() => setShowEdit(false)}>Cancel</button>
                  <button type="submit" className={styles.btnPrimary}>Save Changes</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
