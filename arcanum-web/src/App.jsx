import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import BootScreen from './components/BootScreen';
import ScanlineOverlay from './components/ScanlineOverlay';
import Feed from './pages/Feed';
import Tips from './pages/Tips';
import Vault from './pages/Vault';
import Settings from './pages/Settings';

const NAV_ITEMS = [
  { path: '/', label: 'Feed', icon: '⟩' },
  { path: '/tips', label: 'Tips', icon: '⚡' },
  { path: '/vault', label: 'Vault', icon: '★' },
  { path: '/settings', label: 'Settings', icon: '⚙' },
];

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="w-full"
      >
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Feed />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/vault" element={<Vault />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col relative z-10 w-full overflow-x-hidden">
      {/* Top Navigation Bar - High Blur Glass */}
      <header className="sticky top-0 z-50 bg-void/30 backdrop-blur-xl border-b border-border shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo with Glow */}
          <div className="flex items-center gap-2 group cursor-default">
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-green-phosphor font-mono text-xl font-black tracking-widest animate-glow drop-shadow-[0_0_8px_rgba(0,255,65,0.8)]"
            >
              ARCANUM
            </motion.span>
            <span className="text-text-tertiary font-mono text-xs opacity-50 group-hover:opacity-100 transition-opacity">v1.1</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden sm:flex items-center gap-2">
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `
                  relative px-4 py-2 font-mono text-xs font-bold tracking-widest rounded-md
                  overflow-hidden transition-all duration-300
                  ${isActive 
                    ? 'text-void' 
                    : 'text-text-secondary hover:text-green-phosphor'
                  }
                `}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-green-phosphor rounded-md z-0 shadow-[0_0_12px_rgba(0,255,65,0.6)]"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8 relative">
        <AnimatedRoutes />
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-void/50 backdrop-blur-xl border-t border-border z-50">
        <div className="flex justify-around py-3">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `
                flex flex-col items-center gap-1 px-3 py-1
                font-mono text-xs transition-colors
                ${isActive 
                  ? 'text-green-phosphor drop-shadow-[0_0_5px_rgba(0,255,65,0.6)]' 
                  : 'text-text-tertiary hover:text-text-secondary'
                }
              `}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-[10px] uppercase font-bold tracking-wider">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Bottom padding for mobile nav */}
      <div className="h-20 sm:hidden" />
    </div>
  );
}

export default function App() {
  const [booted, setBooted] = useState(false);

  const handleBootComplete = useCallback(() => {
    setBooted(true);
  }, []);

  return (
    <BrowserRouter>
      {/* Background aesthetic particles could go here if needed, radial gradients in index.css cover the base */}
      <ScanlineOverlay />
      <AnimatePresence mode="wait">
        {!booted && (
          <motion.div key="boot" exit={{ opacity: 0, filter: 'blur(10px)' }} className="relative z-50">
            <BootScreen onComplete={handleBootComplete} />
          </motion.div>
        )}
      </AnimatePresence>
      {booted && <AppLayout />}
    </BrowserRouter>
  );
}
