// ============================================================
// WanderLog — Budget Tracker Component
// ============================================================
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, IndianRupee, TrendingUp, X } from 'lucide-react';
import styles from './BudgetTracker.module.css';

const CATEGORIES = [
  { key: 'transport', label: 'Transport', color: '#6b8cae', emoji: '🚗' },
  { key: 'stay', label: 'Stay', color: '#5b9a6f', emoji: '🏨' },
  { key: 'food', label: 'Food', color: '#e8a838', emoji: '🍽️' },
  { key: 'activity', label: 'Activity', color: '#c05e3c', emoji: '🏔️' },
  { key: 'gear', label: 'Gear', color: '#8b3a62', emoji: '🎒' },
  { key: 'other', label: 'Other', color: '#a09a93', emoji: '📦' },
];

export default function BudgetTracker({ budget = [], onChange }) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ label: '', amount: '', category: 'food' });

  const total = budget.reduce((s, b) => s + (b.amount || 0), 0);

  // Group by category
  const grouped = {};
  budget.forEach(b => {
    const cat = b.category || 'other';
    if (!grouped[cat]) grouped[cat] = { items: [], total: 0 };
    grouped[cat].items.push(b);
    grouped[cat].total += b.amount || 0;
  });

  const handleAdd = () => {
    if (!form.label.trim() || !form.amount) return;
    const newItem = {
      id: crypto.randomUUID(),
      label: form.label.trim(),
      amount: parseFloat(form.amount),
      category: form.category,
    };
    onChange([...budget, newItem]);
    setForm({ label: '', amount: '', category: 'food' });
    setShowAdd(false);
  };

  const handleRemove = (id) => {
    onChange(budget.filter(b => b.id !== id));
  };

  return (
    <div className={styles.tracker}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <IndianRupee size={18} />
          <h3>Trip Budget</h3>
        </div>
        <button className={styles.addBtn} onClick={() => setShowAdd(!showAdd)}>
          {showAdd ? <X size={16} /> : <Plus size={16} />}
        </button>
      </div>

      {/* Total */}
      <div className={styles.totalCard}>
        <span className={styles.totalLabel}>Total Spent</span>
        <span className={styles.totalValue}>₹{total.toLocaleString('en-IN')}</span>
      </div>

      {/* Category breakdown bar */}
      {total > 0 && (
        <div className={styles.breakdownBar}>
          {CATEGORIES.map(cat => {
            const pct = grouped[cat.key] ? (grouped[cat.key].total / total) * 100 : 0;
            if (pct === 0) return null;
            return (
              <div
                key={cat.key}
                className={styles.barSegment}
                style={{ width: `${pct}%`, background: cat.color }}
                title={`${cat.label}: ₹${grouped[cat.key]?.total.toLocaleString('en-IN')}`}
              />
            );
          })}
        </div>
      )}

      {/* Category legend + items */}
      <div className={styles.categories}>
        {CATEGORIES.map(cat => {
          if (!grouped[cat.key]) return null;
          return (
            <div key={cat.key} className={styles.catGroup}>
              <div className={styles.catHeader}>
                <span className={styles.catDot} style={{ background: cat.color }} />
                <span className={styles.catEmoji}>{cat.emoji}</span>
                <span className={styles.catLabel}>{cat.label}</span>
                <span className={styles.catTotal}>₹{grouped[cat.key].total.toLocaleString('en-IN')}</span>
              </div>
              <div className={styles.catItems}>
                {grouped[cat.key].items.map(item => (
                  <div key={item.id} className={styles.catItem}>
                    <span>{item.label}</span>
                    <span className={styles.catItemAmount}>₹{item.amount.toLocaleString('en-IN')}</span>
                    <button className={styles.removeBtn} onClick={() => handleRemove(item.id)}>
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {budget.length === 0 && !showAdd && (
        <p className={styles.empty}>No expenses tracked yet</p>
      )}

      {/* Add expense form */}
      <AnimatePresence>
        {showAdd && (
          <motion.div
            className={styles.addForm}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <input
              className={styles.input}
              placeholder="What did you spend on?"
              value={form.label}
              onChange={e => setForm({ ...form, label: e.target.value })}
              autoFocus
            />
            <div className={styles.addRow}>
              <div className={styles.amountInput}>
                <span>₹</span>
                <input
                  type="number"
                  placeholder="Amount"
                  value={form.amount}
                  onChange={e => setForm({ ...form, amount: e.target.value })}
                />
              </div>
              <select
                className={styles.catSelect}
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
              >
                {CATEGORIES.map(c => (
                  <option key={c.key} value={c.key}>{c.emoji} {c.label}</option>
                ))}
              </select>
            </div>
            <button className={styles.submitBtn} onClick={handleAdd}>Add Expense</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
