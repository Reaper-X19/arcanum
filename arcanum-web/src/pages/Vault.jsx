import { useState } from 'react';
import { useBookmarks } from '../hooks/useBookmarks';
import { getCategoryById } from '../utils/categoryConfig';
import { timeAgo } from '../utils/timeAgo';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Download, Trash2, X } from 'lucide-react';

export default function Vault() {
  const { bookmarks, removeBookmark, clearAll, exportJSON } = useBookmarks();
  const [filter, setFilter] = useState('all'); // 'all' | 'article' | 'tip'

  const filtered = filter === 'all'
    ? bookmarks
    : bookmarks.filter(b => b.type === filter);

  const articleCount = bookmarks.filter(b => b.type === 'article').length;
  const tipCount = bookmarks.filter(b => b.type === 'tip').length;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
  };

  return (
    <motion.div 
      className="flex flex-col gap-6" 
      id="vault-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <Database className="w-5 h-5 text-green-phosphor animate-glow" />
          <h1 className="font-mono text-xl font-bold text-text-primary tracking-wide">VAULT</h1>
          <span className="text-text-tertiary text-xs font-mono px-2 py-1 rounded bg-black/40 border border-border/50 backdrop-blur-sm shadow-sm">
            {bookmarks.length} saved
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportJSON}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-border/80 rounded bg-black/40 backdrop-blur-sm text-text-secondary hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all shadow-sm cursor-pointer"
          >
            <Download size={14} /> EXPORT
          </button>
          {bookmarks.length > 0 && (
            <button
              onClick={() => {
                if (confirm('Clear all saved items?')) clearAll();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-border/80 rounded bg-black/40 backdrop-blur-sm text-text-secondary hover:text-red hover:border-red/50 hover:bg-red/10 transition-all shadow-sm cursor-pointer"
            >
              <Trash2 size={14} /> CLEAR ALL
            </button>
          )}
        </div>
      </motion.div>

      {/* Filter tabs */}
      <motion.div variants={itemVariants} className="flex gap-2 p-1 bg-black/40 rounded-lg border border-border/30 backdrop-blur-sm w-fit shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
        {[
          { key: 'all', label: `ALL (${bookmarks.length})` },
          { key: 'article', label: `ARTICLES (${articleCount})` },
          { key: 'tip', label: `TIPS (${tipCount})` },
        ].map(tab => {
          const isActive = filter === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`
                relative px-4 py-2 text-xs font-mono rounded-md transition-colors cursor-pointer z-10 font-bold tracking-wider
                ${isActive ? 'text-black' : 'text-text-secondary hover:text-text-primary'}
              `}
            >
              {isActive && (
                <motion.div
                  layoutId="vault-active-tab"
                  className="absolute inset-0 bg-green-phosphor rounded-md z-[-1] shadow-[0_0_15px_rgba(0,255,102,0.4)]"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </motion.div>

      {/* Items */}
      {filtered.length === 0 ? (
        <motion.div variants={itemVariants} className="text-center py-20 glass-panel border-dashed border-border/50 flex flex-col items-center justify-center">
          <Database size={40} className="text-text-tertiary mb-4 opacity-50" />
          <p className="font-mono text-text-secondary text-sm">
            [0] Vault is empty
          </p>
          <p className="font-mono text-text-tertiary text-xs mt-2">
            Save articles and tips to access them here
          </p>
        </motion.div>
      ) : (
        <div className="flex flex-col gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => {
              const cat = item.category ? getCategoryById(item.category) : null;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  transition={{ delay: index * 0.05, type: 'spring', stiffness: 300, damping: 30 }}
                  whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
                  className="glass-panel p-4 flex items-start gap-4 group"
                >
                  {/* Type badge */}
                  <span className={`
                    terminal-tag text-xs shrink-0 font-bold tracking-wider mt-0.5
                    ${item.type === 'tip' 
                      ? 'text-amber bg-amber/10 border-amber/30' 
                      : 'text-green-phosphor bg-green-phosphor/10 border-green-phosphor/30'}
                  `}>
                    {item.type === 'tip' ? 'TIP' : (cat?.tag || 'ARTICLE')}
                  </span>

                  {/* Content */}
                  <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-base font-bold text-text-primary hover:text-green-phosphor transition-colors line-clamp-2"
                      >
                        {item.title}
                      </a>
                    ) : (
                      <span className="font-mono text-base font-bold text-text-primary line-clamp-2">
                        {item.title}
                      </span>
                    )}
                    <div className="flex items-center gap-3">
                      {item.source && (
                        <span className="text-text-secondary text-xs bg-black/40 px-2 py-0.5 rounded border border-border/40">
                          {item.source}
                        </span>
                      )}
                      {item.savedAt && (
                        <span className="text-text-tertiary text-xs tracking-wider">
                          SAVED {timeAgo(item.savedAt).toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeBookmark(item.id)}
                    className="
                      p-2 rounded-full bg-black/40 border border-border/50 text-text-tertiary 
                      hover:text-red hover:bg-red/10 hover:border-red/40 hover:shadow-[0_0_10px_rgba(255,51,51,0.2)]
                      transition-all opacity-0 group-hover:opacity-100 cursor-pointer shrink-0
                    "
                    title="Remove from Vault"
                  >
                    <X size={16} />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}
