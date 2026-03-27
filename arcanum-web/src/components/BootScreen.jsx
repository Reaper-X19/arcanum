import { useState, useEffect } from 'react';

const bootLines = [
  { text: 'ARCANUM v1.0.0', delay: 0, style: 'title' },
  { text: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', delay: 100, style: 'divider' },
  { text: '[OK] Loading threat intelligence feeds...', delay: 300 },
  { text: '[OK] Initializing CVE scanner...', delay: 600 },
  { text: '[OK] Connecting to AI news aggregator...', delay: 900 },
  { text: '[OK] Syncing competitive programming feeds...', delay: 1200 },
  { text: '[OK] Decrypting tip vault...', delay: 1500 },
  { text: '[OK] All systems nominal.', delay: 1800 },
  { text: '', delay: 2000, style: 'divider' },
  { text: '> LAUNCHING INTERFACE... ▮', delay: 2200, style: 'launch' },
];

export default function BootScreen({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([]);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timeouts = bootLines.map((line, i) =>
      setTimeout(() => {
        setVisibleLines(prev => [...prev, line]);
      }, line.delay)
    );

    const completeTimeout = setTimeout(() => {
      onComplete();
    }, 2800);

    return () => {
      timeouts.forEach(clearTimeout);
      clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  useEffect(() => {
    const handleKey = () => {
      setDismissed(true);
      onComplete();
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('click', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('click', handleKey);
    };
  }, [onComplete]);

  if (dismissed) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-void">
      <div className="w-full max-w-lg p-8 font-mono">
        {visibleLines.map((line, i) => (
          <div
            key={i}
            className={`animate-fade-in ${
              line.style === 'title'
                ? 'text-green-phosphor text-2xl font-bold mb-1 animate-glow'
                : line.style === 'divider'
                ? 'text-green-phosphor/30 text-sm'
                : line.style === 'launch'
                ? 'text-green-phosphor text-lg mt-2 font-bold'
                : 'text-text-secondary text-sm'
            }`}
          >
            {line.text.startsWith('[OK]') ? (
              <>
                <span className="text-green-phosphor">[OK]</span>
                <span className="text-text-primary">{line.text.slice(4)}</span>
              </>
            ) : (
              line.text
            )}
          </div>
        ))}
        <p className="text-text-tertiary text-xs mt-6 animate-pulse">
          Press any key to skip...
        </p>
      </div>
    </div>
  );
}
