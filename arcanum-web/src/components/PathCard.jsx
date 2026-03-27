import { useState } from 'react';
import { useTipsByPath } from '../hooks/useDailyTip';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Star, ChevronRight } from 'lucide-react';

export default function PathCard({ path, onSaveTip, isBookmarked }) {
  const [expanded, setExpanded] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const tips = useTipsByPath(path.id);
  const displayedTips = showAll ? tips : tips.slice(0, 3);

  return (
    <motion.div 
      className="glass-panel overflow-hidden border border-border/60" 
      id={`path-${path.id}`}
      whileHover={{ borderColor: 'rgba(0, 255, 102, 0.2)' }}
    >
      {/* Header — clickable to expand */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="
          w-full flex items-center justify-between p-4
          hover:bg-surface-hover/50 transition-colors cursor-pointer
          text-left
        "
      >
        <div className="flex items-center gap-3">
          <span className="terminal-tag text-xs font-bold text-cyan-400 bg-cyan-400/10 border-cyan-400/30">
            {path.tag}
          </span>
          <span className="font-mono text-sm text-text-primary font-bold tracking-wide">
            {path.name}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-text-tertiary text-xs font-mono px-2 py-0.5 rounded bg-black/40 border border-border/50">
            {tips.length} tips
          </span>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            <ChevronDown size={18} className="text-text-tertiary hover:text-green-phosphor transition-colors" />
          </motion.div>
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-border/40 bg-black/20">
              {displayedTips.map((tip, i) => (
                <div
                  key={tip.id}
                  className={`
                    p-4 flex flex-col gap-2
                    ${i < displayedTips.length - 1 ? 'border-b border-border/30' : ''}
                  `}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-mono text-sm text-text-primary font-semibold">
                      {tip.title}
                    </h4>
                    <button
                      onClick={() => onSaveTip(tip)}
                      className={`shrink-0 p-1 rounded transition-all cursor-pointer ${
                        isBookmarked(tip.id) 
                          ? 'text-amber hover:text-amber/80 bg-amber/10' 
                          : 'text-text-tertiary hover:text-green-phosphor hover:bg-green-phosphor/10'
                      }`}
                      title={isBookmarked(tip.id) ? "Unsave" : "Save tip"}
                    >
                      <Star size={14} className={isBookmarked(tip.id) ? "fill-current" : ""} />
                    </button>
                  </div>
                  <p className="text-text-secondary text-xs leading-relaxed">
                    {tip.body}
                  </p>
                  {tip.command && (
                    <code className="code-block text-xs mt-2 bg-black/60 border border-border/50 p-2 rounded">
                      <span className="text-text-tertiary select-none mr-2">❯</span>
                      <span className="text-cyan-400/90">{tip.command}</span>
                    </code>
                  )}
                </div>
              ))}

              {tips.length > 3 && !showAll && (
                <button
                  onClick={() => setShowAll(true)}
                  className="
                    w-full p-3 text-xs font-mono text-green-phosphor
                    hover:bg-green-phosphor/10 transition-colors
                    border-t border-border/40 cursor-pointer
                    flex items-center justify-center gap-2
                  "
                >
                  <ChevronRight size={14} /> LOAD {tips.length - 3} MORE TIPS
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
