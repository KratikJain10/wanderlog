// ============================================================
// WanderLog — Shared helpers and constants
// ============================================================

export const TRIP_TYPES = {
  trek: { emoji: '🏔️', label: 'Trek', color: '#5b9a6f' },
  road_trip: { emoji: '🚗', label: 'Road Trip', color: '#e8a838' },
  beach: { emoji: '🏖️', label: 'Beach', color: '#6b8cae' },
  city: { emoji: '🏙️', label: 'City', color: '#c05e3c' },
  camping: { emoji: '⛺', label: 'Camping', color: '#5b9a6f' },
  backpacking: { emoji: '🎒', label: 'Backpacking', color: '#e8a838' },
  pilgrimage: { emoji: '🙏', label: 'Pilgrimage', color: '#d98b6e' },
  vlog: { emoji: '📹', label: 'Vlog Trip', color: '#c05e3c' },
  other: { emoji: '✈️', label: 'Travel', color: '#a09a93' },
};

export const MOODS = [
  { emoji: '🤩', label: 'Ecstatic' },
  { emoji: '😊', label: 'Happy' },
  { emoji: '😌', label: 'Peaceful' },
  { emoji: '🥱', label: 'Tired' },
  { emoji: '😤', label: 'Frustrated' },
  { emoji: '🥶', label: 'Cold' },
  { emoji: '🥵', label: 'Hot' },
  { emoji: '😢', label: 'Emotional' },
  { emoji: '🤯', label: 'Mind-blown' },
  { emoji: '💪', label: 'Accomplished' },
];

export const COVER_GRADIENTS = [
  'linear-gradient(135deg, #e8a838, #c05e3c)',
  'linear-gradient(135deg, #5b9a6f, #3a6b4a)',
  'linear-gradient(135deg, #6b8cae, #4a6b8a)',
  'linear-gradient(135deg, #c05e3c, #8b3a62)',
  'linear-gradient(135deg, #e8a838, #5b9a6f)',
  'linear-gradient(135deg, #8b3a62, #6b8cae)',
];

export function getCoverGradient(id) {
  if (!id) return COVER_GRADIENTS[0];
  const hash = id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return COVER_GRADIENTS[hash % COVER_GRADIENTS.length];
}

export function formatDate(date, style = 'medium') {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d)) return '';
  if (style === 'short') return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  if (style === 'long') return d.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatRelative(date) {
  if (!date) return '';
  const diff = Date.now() - new Date(date).getTime();
  const d = Math.floor(diff / 86400000);
  if (d > 30) return formatDate(date);
  if (d > 0) return `${d}d ago`;
  const h = Math.floor(diff / 3600000);
  if (h > 0) return `${h}h ago`;
  const m = Math.floor(diff / 60000);
  if (m > 0) return `${m}m ago`;
  return 'Just now';
}

export function daysBetween(start, end) {
  if (!start || !end) return 0;
  return Math.max(Math.ceil((new Date(end) - new Date(start)) / 86400000), 1);
}

export async function compressImage(file, maxDim = 1600, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) { height = Math.round(height * maxDim / width); width = maxDim; }
          else { width = Math.round(width * maxDim / height); height = maxDim; }
        }
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Compression failed')), 'image/webp', quality);
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
