import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Star, Terminal } from 'lucide-react';

export default function TipCard({ tip, onSave, isSaved }) {
  const [copied, setCopied] = useState(false);

  const copyCommand = async (command) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for non-HTTPS
      const textarea = document.createElement('textarea');
      textarea.value = command;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!tip) return null;

  return (
    <motion.div 
      className="glass-panel p-5 border-l-2 border-l-green-phosphor shadow-glow-sm" 
      id={`tip-${tip.id}`}
      whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="terminal-tag text-xs font-bold tracking-wider text-green-phosphor bg-green-phosphor/10 border-green-phosphor/30">
          {tip.path.toUpperCase()}
        </span>
        <span className="text-text-tertiary text-xs font-mono ml-auto uppercase tracking-widest opacity-80">
          Daily Tip
        </span>
      </div>

      {/* Title */}
      <h3 className="font-mono text-lg font-bold text-text-primary mb-3">
        {tip.title}
      </h3>

      {/* Body */}
      <p className="text-text-secondary text-sm leading-relaxed mb-4">
        {tip.body}
      </p>

      {/* Command block (if present) */}
      {tip.command && (
        <div className="relative mb-4 group">
          <div className="code-block bg-black/50 border border-border/50 text-sm p-3 rounded-md font-mono text-text-primary overflow-x-auto">
            <span className="text-text-tertiary select-none mr-2">❯</span>
            <span className="text-cyan-400">{tip.command}</span>
          </div>
          <button
            onClick={() => copyCommand(tip.command)}
            className="
              absolute top-2 right-2 p-1.5 rounded text-text-tertiary hover:text-green-phosphor hover:bg-green-phosphor/10 transition-colors
              opacity-0 group-hover:opacity-100
            "
            title="Copy Command"
          >
            {copied ? <Check size={16} className="text-green-phosphor" /> : <Copy size={16} />}
          </button>
        </div>
      )}

      {/* Tags & Actions */}
      <div className="flex items-center justify-between mt-2 pt-4 border-t border-border/30">
        <div className="flex gap-2 flex-wrap">
          {tip.tags && tip.tags.map(tag => (
            <span key={tag} className="text-text-tertiary text-xs font-mono">
              #{tag}
            </span>
          ))}
        </div>
        
        <button
          onClick={() => onSave(tip)}
          className={`
            flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-sm border transition-all cursor-pointer
            ${isSaved
              ? 'border-amber/50 text-amber bg-amber/10 shadow-[0_0_10px_rgba(255,191,0,0.1)]'
              : 'border-border text-text-secondary hover:border-green-phosphor/40 hover:text-green-phosphor hover:bg-green-phosphor/5'
            }
          `}
        >
          <Star size={14} className={isSaved ? "fill-amber" : ""} />
          {isSaved ? 'SAVED' : 'SAVE'}
        </button>
      </div>
    </motion.div>
  );
}
