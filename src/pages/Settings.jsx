// ============================================================
// WanderLog — Settings Page
// ============================================================
import { useRef, useState } from 'react';
import { useStore } from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Upload, Trash2, AlertTriangle, Shield, Smartphone, Info } from 'lucide-react';
import styles from './Settings.module.css';

export default function Settings() {
  const { exportData, importData, clearData, showToast } = useStore();
  const fileRef = useRef();
  const [showClear, setShowClear] = useState(false);

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await importData(file);
    } catch {
      showToast('Invalid backup file', 'error');
    }
    e.target.value = '';
  };

  const handleClear = async () => {
    await clearData();
    setShowClear(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Settings</h1>
        <p>Manage your data & preferences</p>
      </div>

      {/* Data Management */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <Shield size={20} /> Data Management
        </h2>

        <div className={styles.row}>
          <div>
            <div className={styles.rowLabel}>Export Data</div>
            <div className={styles.rowDesc}>Download all your trips, entries, and photos as a JSON backup file.</div>
          </div>
          <button className={styles.btnSecondary} onClick={exportData}>
            <Download size={16} /> Export
          </button>
        </div>

        <div className={styles.row}>
          <div>
            <div className={styles.rowLabel}>Import Data</div>
            <div className={styles.rowDesc}>Restore from a previously exported WanderLog backup file.</div>
          </div>
          <button className={styles.btnSecondary} onClick={() => fileRef.current?.click()}>
            <Upload size={16} /> Import
          </button>
          <input ref={fileRef} type="file" accept=".json" hidden onChange={handleImport} />
        </div>

        <div className={styles.row}>
          <div>
            <div className={styles.rowLabel} style={{ color: 'var(--danger)' }}>Clear All Data</div>
            <div className={styles.rowDesc}>Permanently delete all trips, entries, and photos. This cannot be undone.</div>
          </div>
          <button className={styles.btnDanger} onClick={() => setShowClear(true)}>
            <Trash2 size={16} /> Clear
          </button>
        </div>
      </section>

      {/* About */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <Info size={20} /> About
        </h2>

        <div className={styles.row}>
          <div>
            <div className={styles.rowLabel}>WanderLog</div>
            <div className={styles.rowDesc}>Version 1.0.0 • Built with React + Vite</div>
          </div>
        </div>

        <div className={styles.row}>
          <div>
            <div className={styles.rowLabel}>Storage</div>
            <div className={styles.rowDesc}>All data is stored locally on your device using IndexedDB. Nothing is sent to any server.</div>
          </div>
          <div className={styles.badge}><Smartphone size={14} /> Local Only</div>
        </div>

        <div className={styles.row}>
          <div>
            <div className={styles.rowLabel}>Tech Stack</div>
            <div className={styles.rowDesc}>React, Vite, Zustand, Dexie.js, Leaflet, Framer Motion</div>
          </div>
        </div>
      </section>

      {/* Upgrade CTA */}
      <section className={styles.upgradeBanner}>
        <div>
          <h3>Upgrade to Explorer</h3>
          <p>Unlimited trips, unlimited photos, cloud backup, and more.</p>
        </div>
        <button className={styles.btnPrimary}>Upgrade — ₹299/year</button>
      </section>

      {/* Clear confirmation */}
      <AnimatePresence>
        {showClear && (
          <motion.div className={styles.modalBackdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowClear(false)}>
            <motion.div className={styles.modal} initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} onClick={e => e.stopPropagation()}>
              <AlertTriangle size={36} color="var(--danger)" />
              <h3>Clear all data?</h3>
              <p>This will permanently delete every trip, entry, and photo. This action cannot be reversed.</p>
              <div className={styles.modalActions}>
                <button className={styles.btnGhost} onClick={() => setShowClear(false)}>Cancel</button>
                <button className={styles.btnDanger} onClick={handleClear}>Delete Everything</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
