// ============================================================
// WanderLog — App Layout (Sidebar + Navbar + Content + Search)
// ============================================================
import { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { motion } from 'framer-motion';
import {
  Compass, Map, Image, BarChart3, Settings, Plus, Search,
  Menu, X, ChevronRight, LogOut
} from 'lucide-react';
import SearchModal from './SearchModal';
import WelcomeModal from './WelcomeModal';
import styles from './AppLayout.module.css';

const navItems = [
  { to: '/app', icon: Compass, label: 'My Trips', end: true },
  { to: '/app/map', icon: Map, label: 'Map Explorer' },
  { to: '/app/gallery', icon: Image, label: 'Gallery' },
  { to: '/app/stats', icon: BarChart3, label: 'Statistics' },
  { to: '/app/settings', icon: Settings, label: 'Settings' },
];

export default function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, setSidebarOpen } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  // ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // First-time welcome
  useEffect(() => {
    const seen = localStorage.getItem('wanderlog_welcomed');
    if (!seen) {
      setTimeout(() => setShowWelcome(true), 800);
    }
  }, []);

  const dismissWelcome = () => {
    setShowWelcome(false);
    localStorage.setItem('wanderlog_welcomed', '1');
  };

  return (
    <div className={styles.layout}>
      {/* Sidebar overlay on mobile */}
      {sidebarOpen && (
        <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarLogo} onClick={() => navigate('/app')}>
          <div className={styles.logoIcon}>W</div>
          <span className={styles.logoText}>WanderLog</span>
        </div>

        <nav className={styles.sidebarNav}>
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <button className={styles.newTripBtn} onClick={() => {
            setSidebarOpen(false);
            navigate('/app', { state: { openCreate: true } });
          }}>
            <Plus size={18} />
            <span>New Trip</span>
          </button>
          <div className={styles.userBlock}>
            <div className={styles.userAvatar}>T</div>
            <div>
              <div className={styles.userName}>Traveler</div>
              <div className={styles.userSub}>Free plan</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className={styles.main}>
        {/* Top Nav */}
        <header className={styles.topbar}>
          <div className={styles.topbarLeft}>
            <button
              className={styles.menuBtn}
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <div className={styles.topbarLogo} onClick={() => navigate('/app')}>
              <div className={styles.logoIconSm}>W</div>
              <span className={styles.logoTextSm}>WanderLog</span>
            </div>
          </div>
          <div className={styles.topbarRight}>
            <button className={styles.searchBtn} onClick={() => setSearchOpen(true)}>
              <Search size={18} />
              <span className={styles.searchText}>Search trips…</span>
              <kbd className={styles.searchKbd}>⌘K</kbd>
            </button>
          </div>
        </header>

        {/* Page content */}
        <motion.main
          className={styles.content}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <Outlet />
        </motion.main>

        {/* Bottom nav for mobile */}
        <nav className={styles.bottomNav}>
          {navItems.slice(0, 4).map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `${styles.bottomNavItem} ${isActive ? styles.bottomNavItemActive : ''}`
              }
            >
              <Icon size={22} />
              <span>{label.split(' ')[0]}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Welcome Modal */}
      <WelcomeModal isOpen={showWelcome} onClose={dismissWelcome} />
    </div>
  );
}
