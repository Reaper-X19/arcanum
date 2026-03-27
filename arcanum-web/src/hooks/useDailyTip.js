import { useMemo } from 'react';
import tipsData from '../data/tips.json';

/**
 * Arcanum — useDailyTip Hook
 * Deterministic tip rotation by day-of-year
 */
export function useDailyTip() {
  const dailyTip = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

    const allTips = tipsData.tips || [];
    if (allTips.length === 0) return null;

    const index = dayOfYear % allTips.length;
    return allTips[index];
  }, []);

  return dailyTip;
}

/**
 * Get tips for a specific learning path
 */
export function useTipsByPath(pathId) {
  return useMemo(() => {
    const allTips = tipsData.tips || [];
    return allTips.filter(tip => tip.path === pathId);
  }, [pathId]);
}

/**
 * Get all available learning paths
 */
export function usePaths() {
  return useMemo(() => {
    return tipsData.paths || [];
  }, []);
}
