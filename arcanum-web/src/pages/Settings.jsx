import { useState, useEffect } from 'react';
import { CATEGORIES } from '../utils/categoryConfig';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, ShieldAlert } from 'lucide-react';

const SETTINGS_KEY = 'arcanum-settings';

const defaultSettings = {
  visibleCategories: CATEGORIES.map(c => c.id),
  autoRefresh: 'off', // 'off' | '15' | '30' | '60'
  fontSize: 'medium', // 'small' | 'medium' | 'large'
};

export default function Settings() {
  const [settings, setSettings] = useState(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_KEY);
      return stored ? { ...defaultSettings, ...JSON.parse(stored) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    // Apply font size
    const sizes = { small: '12px', medium: '14px', large: '16px' };
    document.documentElement.style.fontSize = sizes[settings.fontSize] || '14px';
  }, [settings]);

  const toggleCategory = (id) => {
    setSettings(prev => ({
      ...prev,
      visibleCategories: prev.visibleCategories.includes(id)
        ? prev.visibleCategories.filter(c => c !== id)
        : [...prev.visibleCategories, id],
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <motion.div 
      className="flex flex-col gap-6 w-full max-w-4xl" 
      id="settings-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center gap-3 mb-2">
        <SettingsIcon className="w-5 h-5 text-green-phosphor animate-spin-slow" />
        <h1 className="font-mono text-xl font-bold text-text-primary tracking-wide">SETTINGS</h1>
      </motion.div>

      {/* Visible Categories */}
      <motion.section variants={itemVariants} className="glass-panel p-6 flex flex-col gap-5">
        <div className="flex items-center gap-2 border-b border-border/30 pb-3">
          <h2 className="font-mono text-sm font-bold text-text-primary tracking-wider">
            VISIBLE CATEGORIES
          </h2>
          <span className="text-text-tertiary text-xs font-mono ml-auto px-2 py-0.5 rounded bg-black/40 border border-border/50">
            {settings.visibleCategories.length} / {CATEGORIES.length} active
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {CATEGORIES.map(cat => {
            const visible = settings.visibleCategories.includes(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-md border text-sm font-mono
                  transition-all duration-300 cursor-pointer text-left w-full
                  ${visible
                    ? 'border-green-phosphor/40 text-text-primary bg-green-phosphor/10 shadow-[0_0_15px_rgba(0,255,102,0.05)]'
                    : 'border-border/50 bg-black/40 text-text-tertiary hover:text-text-secondary hover:border-border hover:bg-surface-hover/50'
                  }
                `}
              >
                <div className={`w-3 h-3 rounded-full shrink-0 transition-all duration-300 ${visible ? 'bg-green-phosphor shadow-[0_0_8px_rgba(0,255,102,0.6)] scale-110' : 'bg-text-tertiary/50'}`} />
                <div className="flex flex-col min-w-0">
                  <span className={`font-bold tracking-wider ${visible ? 'text-green-phosphor' : ''}`}>{cat.tag}</span>
                  <span className="text-text-secondary text-xs truncate max-w-[150px]">{cat.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      </motion.section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Auto Refresh */}
        <motion.section variants={itemVariants} className="glass-panel p-6 flex flex-col gap-5">
          <div className="border-b border-border/30 pb-3">
            <h2 className="font-mono text-sm font-bold text-text-primary tracking-wider">
              AUTO-REFRESH INTERVAL
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { value: 'off', label: 'OFF' },
              { value: '15', label: '15MIN' },
              { value: '30', label: '30MIN' },
              { value: '60', label: '1HR' },
            ].map(opt => (
              <button
                key={opt.value}
                onClick={() => setSettings(prev => ({ ...prev, autoRefresh: opt.value }))}
                className={`
                  px-5 py-2.5 text-xs font-mono font-bold tracking-wider border rounded-md transition-all duration-200 cursor-pointer flex-1
                  ${settings.autoRefresh === opt.value
                    ? 'border-green-phosphor/50 text-green-phosphor bg-green-phosphor/10 shadow-[0_0_10px_rgba(0,255,102,0.1)]'
                    : 'border-border/60 bg-black/40 text-text-secondary hover:text-text-primary hover:border-border hover:bg-surface-hover/50'
                  }
                `}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </motion.section>

        {/* Font Size */}
        <motion.section variants={itemVariants} className="glass-panel p-6 flex flex-col gap-5">
          <div className="border-b border-border/30 pb-3">
            <h2 className="font-mono text-sm font-bold text-text-primary tracking-wider">
              FONT SIZE
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { value: 'small', label: 'SMALL' },
              { value: 'medium', label: 'MEDIUM' },
              { value: 'large', label: 'LARGE' },
            ].map(opt => (
              <button
                key={opt.value}
                onClick={() => setSettings(prev => ({ ...prev, fontSize: opt.value }))}
                className={`
                  px-5 py-2.5 text-xs font-mono font-bold tracking-wider border rounded-md transition-all duration-200 cursor-pointer flex-1
                  ${settings.fontSize === opt.value
                    ? 'border-green-phosphor/50 text-green-phosphor bg-green-phosphor/10 shadow-[0_0_10px_rgba(0,255,102,0.1)]'
                    : 'border-border/60 bg-black/40 text-text-secondary hover:text-text-primary hover:border-border hover:bg-surface-hover/50'
                  }
                `}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </motion.section>
      </div>

      {/* About */}
      <motion.section variants={itemVariants} className="glass-panel p-6 border-l-4 border-l-green-phosphor">
        <h2 className="font-mono text-sm font-bold text-text-primary tracking-wider mb-3">
          ABOUT ARCANUM
        </h2>
        <p className="text-text-secondary text-sm font-mono leading-relaxed max-w-2xl bg-black/30 p-4 rounded border border-border/20">
          <span className="text-green-phosphor font-bold">Arcanum v1.0.0</span> — A premium terminal-native news aggregation & learning platform 
          designed for competitive programmers, systems engineers, and offensive security practitioners. 
          <br /><br />
          Built by <span className="text-cyan-400">PhantomAxis</span>.
        </p>
      </motion.section>

      {/* Danger Zone */}
      <motion.section variants={itemVariants} className="glass-panel p-6 border border-red/30 shadow-[0_0_15px_rgba(255,51,51,0.05)] bg-red/5">
        <div className="flex items-center gap-2 mb-4 border-b border-red/20 pb-2">
          <ShieldAlert className="w-5 h-5 text-red" />
          <h2 className="font-mono text-sm font-bold text-red tracking-wider">
            DANGER ZONE
          </h2>
        </div>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => {
              const cache = JSON.parse(localStorage.getItem('arcanum-feed-cache') || '{}');
              Object.keys(cache).forEach(k => localStorage.removeItem(k));
              localStorage.removeItem('arcanum-feed-cache');
            }}
            className="px-5 py-2.5 text-xs font-mono font-bold tracking-wider border border-amber/40 text-amber rounded-md bg-amber/5 hover:bg-amber/15 hover:shadow-[0_0_15px_rgba(255,191,0,0.15)] transition-all duration-200 cursor-pointer"
          >
            CLEAR FEED CACHE
          </button>
          
          <button
            onClick={() => {
              if(confirm("Are you sure? This will delete all saved vault items and reset all settings.")) {
                localStorage.removeItem(SETTINGS_KEY);
                localStorage.removeItem('arcanum-bookmarks');
                setSettings(defaultSettings);
              }
            }}
            className="px-5 py-2.5 text-xs font-mono font-bold tracking-wider border border-red/40 text-red rounded-md bg-red/5 hover:bg-red/15 hover:shadow-[0_0_15px_rgba(255,51,51,0.2)] transition-all duration-200 cursor-pointer"
          >
            RESTORE FACTORY DEFAULTS
          </button>
        </div>
      </motion.section>
    </motion.div>
  );
}
