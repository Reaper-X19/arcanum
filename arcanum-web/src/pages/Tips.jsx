import { useDailyTip, usePaths } from '../hooks/useDailyTip';
import { useBookmarks } from '../hooks/useBookmarks';
import TipCard from '../components/TipCard';
import PathCard from '../components/PathCard';
import { motion } from 'framer-motion';
import { Sparkles, Route } from 'lucide-react';

export default function Tips() {
  const dailyTip = useDailyTip();
  const paths = usePaths();
  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();

  const handleSaveTip = (tip) => {
    if (isBookmarked(tip.id)) {
      removeBookmark(tip.id);
    } else {
      addBookmark({ ...tip, type: 'tip' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <motion.div 
      className="flex flex-col gap-6" 
      id="tips-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Section Header */}
      <motion.div variants={itemVariants} className="flex items-center gap-3 mb-2">
        <Sparkles className="w-5 h-5 text-green-phosphor animate-glow" />
        <h1 className="font-mono text-xl font-bold text-text-primary tracking-wide">
          TIPS & TRICKS
        </h1>
        <span className="text-text-tertiary text-xs font-mono ml-auto px-2 py-1 rounded bg-black/40 border border-border/50 backdrop-blur-sm shadow-sm">
          refreshes daily
        </span>
      </motion.div>

      {/* Daily Tip */}
      {dailyTip && (
        <motion.div variants={itemVariants}>
          <TipCard
            tip={dailyTip}
            onSave={handleSaveTip}
            isSaved={isBookmarked(dailyTip.id)}
          />
        </motion.div>
      )}

      {/* Learning Paths */}
      <motion.div variants={itemVariants} className="flex flex-col gap-4 mt-4">
        <div className="flex items-center gap-3 mb-2">
          <Route className="w-5 h-5 text-cyan-400" />
          <h2 className="font-mono text-lg font-bold text-text-primary tracking-wider">
            EXPLORE PATHS
          </h2>
          <span className="text-text-tertiary text-xs font-mono ml-auto px-2 py-1 rounded bg-black/40 border border-border/50 backdrop-blur-sm shadow-sm">
            {paths.length} learning tracks
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paths.map(path => (
            <motion.div key={path.id} variants={itemVariants}>
              <PathCard
                path={path}
                onSaveTip={handleSaveTip}
                isBookmarked={isBookmarked}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
