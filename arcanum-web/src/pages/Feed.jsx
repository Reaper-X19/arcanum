import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFeed } from '../hooks/useFeed';
import { useBookmarks } from '../hooks/useBookmarks';
import CategoryTabs from '../components/CategoryTabs';
import SearchBar from '../components/SearchBar';
import FeedCard from '../components/FeedCard';

// Stagger variant for the grid
const containerVariant = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

export default function Feed() {
  const [activeCategory, setActiveCategory] = useState('ai');
  const [searchQuery, setSearchQuery] = useState('');
  const { articles, loading, error, hasMore, loadMore, refresh } = useFeed(activeCategory);
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();

  const filteredArticles = useMemo(() => {
    if (!searchQuery.trim()) return articles;
    const q = searchQuery.toLowerCase();
    return articles.filter(
      a => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
    );
  }, [articles, searchQuery]);

  const handleBookmark = (article) => {
    if (isBookmarked(article.id)) {
      removeBookmark(article.id);
    } else {
      addBookmark({ ...article, type: 'article' });
    }
  };

  return (
    <div className="flex flex-col gap-6" id="feed-page">
      {/* Category Tabs */}
      <CategoryTabs activeCategory={activeCategory} onSelect={(id) => {
        setActiveCategory(id);
        setSearchQuery('');
      }} />

      {/* Search + Refresh */}
      <div className="flex gap-3 items-center">
        <div className="flex-1">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search active feed..."
          />
        </div>
        <button
          onClick={refresh}
          className="
            px-4 py-2.5 text-xs font-mono font-bold tracking-widest uppercase
            glass-panel hover:text-green-phosphor cursor-pointer shrink-0
            active:scale-95 transition-transform
          "
          title="Force refresh"
        >
          ⟳ Refresh
        </button>
      </div>

      {/* Error state */}
      {error && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel p-5 border-l-4 border-l-red bg-red/5">
          <p className="font-mono text-sm font-bold tracking-wider text-red drop-shadow-[0_0_8px_var(--color-red)]">
            [ERR] FEED UNAVAILABLE — {error}
          </p>
          <button
            onClick={refresh}
            className="mt-3 text-xs font-mono text-text-primary bg-red/20 px-4 py-2 rounded-md hover:bg-red/40 transition-colors cursor-pointer"
          >
            {'>'} RETRY CONNECTION...
          </button>
        </motion.div>
      )}

      {/* Loading state */}
      {loading && articles.length === 0 && (
        <div className="flex flex-col gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="glass-panel p-5 flex flex-col gap-3">
              <div className="skeleton h-5 w-24" />
              <div className="skeleton h-6 w-3/4" />
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-2/3" />
            </div>
          ))}
          <p className="text-center font-mono text-xs font-bold tracking-widest text-green-phosphor animate-pulse mt-4">
            ████░░░░ ESTABLISHING UPLINK...
          </p>
        </div>
      )}

      {/* Articles grid */}
      {filteredArticles.length > 0 && (
        <motion.div 
          variants={containerVariant}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredArticles.map(article => (
              <FeedCard
                key={article.id}
                article={article}
                onBookmark={handleBookmark}
                isBookmarked={isBookmarked(article.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Empty state */}
      {!loading && filteredArticles.length === 0 && !error && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 glass-panel">
          <p className="font-mono text-text-tertiary text-sm tracking-widest">
            {searchQuery
              ? `[0] QUERY FAILED: "${searchQuery}"`
              : '[0] NO DATA DETECTED IN THIS VECTOR'
            }
          </p>
        </motion.div>
      )}

      {/* Load more */}
      {hasMore && !loading && filteredArticles.length > 0 && (
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={loadMore}
          className="
            w-full py-4 text-sm font-mono font-bold tracking-widest uppercase
            text-green-phosphor glass-panel
            hover:shadow-[0_0_15px_rgba(0,255,65,0.2)] hover:border-green-phosphor/30
            transition-all cursor-pointer mt-2
          "
        >
          {'>'} INITIALIZE NEXT SEQUENCE...
        </motion.button>
      )}

      {loading && articles.length > 0 && (
        <p className="text-center font-mono text-xs font-bold tracking-widest text-green-phosphor animate-pulse py-6">
          DOWNLOADING ARCHIVES...
        </p>
      )}
    </div>
  );
}
