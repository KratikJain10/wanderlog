// ============================================================
// WanderLog — Entry Editor Page
// ============================================================
import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { motion } from 'framer-motion';
import { ArrowLeft, Upload, X, MapPin, Save } from 'lucide-react';
import { MOODS, compressImage } from '../lib/helpers';
import { getEntry, getPhotosByEntry } from '../lib/db';
import styles from './EntryEditor.module.css';

export default function EntryEditor() {
  const { tripId, entryId } = useParams();
  const navigate = useNavigate();
  const { createEntry, updateEntry, addPhoto, removePhoto, showToast } = useStore();
  const isEditing = !!entryId;

  const [form, setForm] = useState({
    title: '',
    content: '',
    date: new Date().toISOString().split('T')[0],
    mood: '',
    location: '',
    weather: '',
    tags: '',
  });
  const [photoFiles, setPhotoFiles] = useState([]); // { file, preview, id?, existing? }
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEditing) {
      loadEntry();
    }
  }, [entryId]);

  const loadEntry = async () => {
    const entry = await getEntry(entryId);
    if (entry) {
      setForm({
        title: entry.title || '',
        content: entry.content || '',
        date: entry.date || '',
        mood: entry.mood || '',
        location: entry.location || '',
        weather: entry.weather || '',
        tags: (entry.tags || []).join(', '),
      });
      const photos = await getPhotosByEntry(entryId);
      setPhotoFiles(photos.map(p => ({
        id: p.id,
        existing: true,
        preview: p.blob ? URL.createObjectURL(p.blob) : null,
      })));
    }
  };

  const handlePhotos = useCallback(async (files) => {
    const newPhotos = [];
    for (const file of files) {
      try {
        const compressed = await compressImage(file);
        newPhotos.push({
          file: compressed,
          preview: URL.createObjectURL(compressed),
        });
      } catch {
        showToast('Failed to process image', 'error');
      }
    }
    setPhotoFiles(prev => [...prev, ...newPhotos]);
  }, []);

  const removePhotoByIndex = (idx) => {
    setPhotoFiles(prev => {
      const item = prev[idx];
      if (item.preview) URL.revokeObjectURL(item.preview);
      if (item.existing && item.id) removePhoto(item.id);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    if (files.length) handlePhotos(files);
  };

  const handleSave = async () => {
    if (!form.title.trim() && !form.content.trim()) {
      showToast('Add a title or some content', 'warning');
      return;
    }

    setSaving(true);
    try {
      const entryData = {
        ...form,
        tripId,
        tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      };

      let savedEntryId;
      if (isEditing) {
        entryData.id = entryId;
        await updateEntry(entryData);
        savedEntryId = entryId;
      } else {
        savedEntryId = await createEntry(entryData);
      }

      // Save new photos
      for (const p of photoFiles) {
        if (!p.existing && p.file) {
          await addPhoto({
            entryId: savedEntryId,
            tripId,
            blob: p.file,
          });
        }
      }

      // Update trip photo/entry count
      navigate(`/app/trip/${tripId}`);
    } catch (err) {
      showToast('Failed to save entry', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      className={styles.editor}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Header */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate(`/app/trip/${tripId}`)}>
          <ArrowLeft size={20} /> Back
        </button>
        <button className={styles.saveBtn} onClick={handleSave} disabled={saving}>
          <Save size={16} /> {saving ? 'Saving…' : isEditing ? 'Update' : 'Save Entry'}
        </button>
      </div>

      {/* Title */}
      <input
        className={styles.titleInput}
        placeholder="Give this entry a title…"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
        autoFocus
      />

      {/* Date + Mood row */}
      <div className={styles.metaRow}>
        <div className={styles.field}>
          <label>Date</label>
          <input
            type="date"
            className={styles.input}
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
          />
        </div>
        <div className={styles.field}>
          <label>Location</label>
          <div className={styles.locationInput}>
            <MapPin size={14} />
            <input
              className={styles.inputFlat}
              placeholder="Where are you?"
              value={form.location}
              onChange={e => setForm({ ...form, location: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Mood */}
      <div className={styles.field}>
        <label>How are you feeling?</label>
        <div className={styles.moodPicker}>
          {MOODS.map(m => (
            <button
              key={m.emoji}
              type="button"
              className={`${styles.moodOption} ${form.mood === m.emoji ? styles.moodSelected : ''}`}
              onClick={() => setForm({ ...form, mood: form.mood === m.emoji ? '' : m.emoji })}
              title={m.label}
            >
              {m.emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <textarea
        className={styles.content}
        placeholder="Write about your day… what did you see, feel, experience?"
        value={form.content}
        onChange={e => setForm({ ...form, content: e.target.value })}
        rows={12}
      />

      {/* Photos */}
      <div className={styles.field}>
        <label>Photos</label>
        <div
          className={styles.photoUpload}
          onDragOver={e => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => document.getElementById('photo-input').click()}
        >
          <Upload size={28} className={styles.uploadIcon} />
          <p>Drop photos here or click to browse</p>
          <span>JPG, PNG, WebP • Auto-compressed</span>
        </div>
        <input
          id="photo-input"
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={e => handlePhotos(Array.from(e.target.files))}
        />
        {photoFiles.length > 0 && (
          <div className={styles.photoPreview}>
            {photoFiles.map((p, i) => (
              <div key={i} className={styles.photoThumb}>
                {p.preview && <img src={p.preview} alt="" />}
                <button className={styles.photoRemove} onClick={() => removePhotoByIndex(i)}>
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tags + Weather */}
      <div className={styles.metaRow}>
        <div className={styles.field}>
          <label>Tags</label>
          <input
            className={styles.input}
            placeholder="summit, camping, sunset"
            value={form.tags}
            onChange={e => setForm({ ...form, tags: e.target.value })}
          />
        </div>
        <div className={styles.field}>
          <label>Weather</label>
          <input
            className={styles.input}
            placeholder="Sunny, 24°C"
            value={form.weather}
            onChange={e => setForm({ ...form, weather: e.target.value })}
          />
        </div>
      </div>
    </motion.div>
  );
}
