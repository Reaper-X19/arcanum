import { motion } from 'framer-motion';
import { ExternalLink, Bookmark, BookmarkCheck } from 'lucide-react';
import { timeAgo, formatAbsolute } from '../utils/timeAgo';
import { getCategoryById } from '../utils/categoryConfig';

export default function FeedCard({ article, onBookmark, isBookmarked }) {
  const cat = getCategoryById(article.category);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="glass-panel glass-panel-hover p-5 flex flex-col gap-3 group"
      id={`article-${article.id}`}
    >
      {/* Header: Tag + Source + Time */}
      <div className="flex items-center gap-3 text-xs">
        <span
          className="terminal-tag"
          style={{
            color: cat.color,
            borderColor: `${cat.color}66`,
            boxShadow: `0 0 10px ${cat.color}33, inset 0 0 8px ${cat.color}33`,
            textShadow: `0 0 4px ${cat.color}80`
          }}
        >
          {cat.tag}
        </span>
        <span className="text-text-tertiary font-mono tracking-wide">{article.source}</span>
        <span className="ml-auto text-text-tertiary font-mono" title={formatAbsolute(article.pubDate)}>
          {timeAgo(article.pubDate)}
        </span>
        {!article.read && (
          <span className="w-2 h-2 rounded-full bg-cyan animate-blink shadow-[0_0_8px_var(--color-cyan)]" title="Unread" />
        )}
      </div>

      {/* Title */}
      <a
        href={article.link}
        target="_blank"
        rel="noopener noreferrer"
        className="
          font-mono text-[15px] font-bold text-text-primary
          group-hover:text-green-phosphor group-hover:drop-shadow-[0_0_8px_rgba(0,255,65,0.4)]
          transition-all duration-300
          line-clamp-2 leading-relaxed mt-1
        "
      >
        {article.title}
      </a>

      {/* Excerpt */}
      {article.excerpt && (
        <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">
          {article.excerpt}
        </p>
      )}

      {/* Actions */}
      <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
        <a
          href={article.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs text-cyan hover:text-cyan-dim hover:drop-shadow-[0_0_5px_var(--color-cyan)] transition-all font-mono tracking-widest uppercase"
        >
          <ExternalLink size={14} />
          <span>Open</span>
        </a>
        <button
          onClick={() => onBookmark(article)}
          className={`
            flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase transition-all cursor-pointer
            ${isBookmarked
              ? 'text-amber drop-shadow-[0_0_5px_var(--color-amber)] hover:opacity-80'
              : 'text-text-tertiary hover:text-green-phosphor hover:drop-shadow-[0_0_5px_var(--color-green-phosphor)]'
            }
          `}
        >
          {isBookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
          <span>{isBookmarked ? 'Saved' : 'Save'}</span>
        </button>
      </div>
    </motion.article>
  );
}
