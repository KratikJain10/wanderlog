// ============================================================
// WanderLog — App Root with Routing + Code Splitting
// ============================================================
import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AppLayout from './components/AppLayout';
import Toast from './components/Toast';

// Eager: core pages
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';

// Lazy: heavy pages (loaded on demand)
const TripDetail = lazy(() => import('./pages/TripDetail'));
const EntryEditor = lazy(() => import('./pages/EntryEditor'));
const MapExplorer = lazy(() => import('./pages/MapExplorer'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Stats = lazy(() => import('./pages/Stats'));
const Settings = lazy(() => import('./pages/Settings'));

function PageLoader() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      height: '60vh',
    }}>
      <div style={{
        width: 36, height: 36, border: '3px solid rgba(255,255,255,0.1)',
        borderTopColor: '#e8a838', borderRadius: '50%',
        animation: 'spin 0.6s linear infinite',
      }} />
    </div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route element={<AppLayout />}>
            <Route path="/app" element={<Dashboard />} />
            <Route path="/app/trip/:id" element={<Suspense fallback={<PageLoader />}><TripDetail /></Suspense>} />
            <Route path="/app/trip/:tripId/entry/new" element={<Suspense fallback={<PageLoader />}><EntryEditor /></Suspense>} />
            <Route path="/app/trip/:tripId/entry/:entryId" element={<Suspense fallback={<PageLoader />}><EntryEditor /></Suspense>} />
            <Route path="/app/map" element={<Suspense fallback={<PageLoader />}><MapExplorer /></Suspense>} />
            <Route path="/app/gallery" element={<Suspense fallback={<PageLoader />}><Gallery /></Suspense>} />
            <Route path="/app/stats" element={<Suspense fallback={<PageLoader />}><Stats /></Suspense>} />
            <Route path="/app/settings" element={<Suspense fallback={<PageLoader />}><Settings /></Suspense>} />
          </Route>
        </Routes>
      </AnimatePresence>
      <Toast />
    </>
  );
}
