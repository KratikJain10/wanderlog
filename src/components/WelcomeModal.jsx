// ============================================================
// WanderLog — Welcome Onboarding Modal
// ============================================================
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, MapPin, Camera, CloudOff, ArrowRight } from 'lucide-react';
import styles from './WelcomeModal.module.css';

export default function WelcomeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className={styles.backdrop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className={styles.modal}
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          <div className={styles.logoRow}>
            <div className={styles.logo}>W</div>
          </div>

          <h2 className={styles.title}>Welcome to WanderLog</h2>
          <p className={styles.subtitle}>
            Your personal travel diary. We've loaded some demo trips to show you around — feel free to explore, edit, or delete them.
          </p>

          <div className={styles.features}>
            {[
              { icon: Compass, text: '4 demo trips pre-loaded with real journal entries' },
              { icon: MapPin, text: 'Pin locations on the map as you travel' },
              { icon: Camera, text: 'Upload photos — auto-compressed for storage' },
              { icon: CloudOff, text: '100% offline — your data never leaves your device' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className={styles.featureRow}>
                <div className={styles.featureIcon}><Icon size={18} /></div>
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className={styles.tip}>
            💡 <strong>Pro tip:</strong> Press <kbd>⌘K</kbd> or <kbd>Ctrl+K</kbd> to search across all your trips and entries instantly.
          </div>

          <button className={styles.startBtn} onClick={onClose}>
            Start Exploring <ArrowRight size={18} />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
