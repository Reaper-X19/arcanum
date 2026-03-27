import { motion } from 'framer-motion';
import { CATEGORIES } from '../utils/categoryConfig';

export default function CategoryTabs({ activeCategory, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-3 pl-1 pt-1 scrollbar-none scroll-smooth">
      {CATEGORIES.map(cat => {
        const isActive = cat.id === activeCategory;
        return (
          <button
            key={cat.id}
            id={`tab-${cat.id}`}
            onClick={() => onSelect(cat.id)}
            style={{ WebkitTapHighlightColor: 'transparent' }}
            className={`
              relative shrink-0 px-4 py-2 font-mono text-xs font-black tracking-widest
              rounded-md transition-colors duration-200 cursor-pointer
              outline-none focus:outline-none
              ${isActive
                ? 'text-void' // White/void text when active on top of bright background
                : 'text-text-secondary hover:text-text-primary bg-surface/40 border border-border/50 hover:bg-surface-hover hover:border-border/80'
              }
            `}
          >
            {isActive && (
              <motion.div
                layoutId="active-tab"
                style={{ backgroundColor: cat.color, boxShadow: `0 0 15px ${cat.color}80` }}
                className="absolute inset-0 rounded-md z-0"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat.tag}</span>
          </button>
        );
      })}
    </div>
  );
}
