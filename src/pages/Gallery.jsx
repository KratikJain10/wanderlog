// ============================================================
// WanderLog — Gallery Page
// ============================================================
import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllPhotos, getAllTrips } from '../lib/db';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import styles from './Gallery.module.css';

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [trips, setTrips] = useState([]);
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    (async () => {
      const [p, t] = await Promise.all([getAllPhotos(), getAllTrips()]);
      setPhotos(p);
      setTrips(t);
    })();
  }, []);

  const filteredPhotos = useMemo(() => {
    if (filter === 'all') return photos;
    return photos.filter(p => p.tripId === filter);
  }, [photos, filter]);

  const photoUrls = useMemo(() => {
    return filteredPhotos.map(p => p.blob ? URL.createObjectURL(p.blob) : null).filter(Boolean);
  }, [filteredPhotos]);

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const prevPhoto = () => setLightbox(i => (i > 0 ? i - 1 : photoUrls.length - 1));
  const nextPhoto = () => setLightbox(i => (i < photoUrls.length - 1 ? i + 1 : 0));

  return (
    <div>
      <div className={styles.header}>
        <div>
          <h1>Gallery</h1>
          <p>{photoUrls.length} photo{photoUrls.length !== 1 ? 's' : ''}</p>
        </div>
        {trips.length > 0 && (
          <select
            className={styles.filter}
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="all">All Trips</option>
            {trips.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        )}
      </div>

      {photoUrls.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}><ImageIcon size={36} /></div>
          <h3>No photos yet</h3>
          <p>Photos from your journal entries will appear here.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {photoUrls.map((url, i) => (
            <motion.div
              key={i}
              className={styles.item}
              onClick={() => openLightbox(i)}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.02, duration: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <img src={url} alt="" loading="lazy" />
            </motion.div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button className={styles.lightboxClose} onClick={closeLightbox}><X size={24} /></button>
            <button className={styles.lightboxNav} style={{ left: 16 }} onClick={(e) => { e.stopPropagation(); prevPhoto(); }}>
              <ChevronLeft size={28} />
            </button>
            <motion.img
              key={lightbox}
              src={photoUrls[lightbox]}
              alt=""
              className={styles.lightboxImg}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={e => e.stopPropagation()}
            />
            <button className={styles.lightboxNav} style={{ right: 16 }} onClick={(e) => { e.stopPropagation(); nextPhoto(); }}>
              <ChevronRight size={28} />
            </button>
            <div className={styles.lightboxCounter}>{lightbox + 1} / {photoUrls.length}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
