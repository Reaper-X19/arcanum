import { useState, useEffect, useCallback } from 'react';
import { API_BASE } from '../utils/categoryConfig';

/**
 * Arcanum — useFeed Hook
 * Fetches articles for a category from the backend with local caching
 */

const localCache = {};
const CACHE_TTL = 15 * 60 * 1000;

export function useFeed(category) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchFeed = useCallback(async (pageNum = 1, forceRefresh = false) => {
    const cacheKey = `${category}-${pageNum}`;
    const cached = localCache[cacheKey];

    if (!forceRefresh && cached && (Date.now() - cached.timestamp) < CACHE_TTL) {
      if (pageNum === 1) {
        setArticles(cached.data);
      } else {
        setArticles(prev => [...prev, ...cached.data]);
      }
      setHasMore(cached.hasMore);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const url = forceRefresh
        ? `${API_BASE}/feed/${category}/refresh`
        : `${API_BASE}/feed/${category}?page=${pageNum}&limit=20`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`Feed unavailable (${res.status})`);

      const data = await res.json();
      const newArticles = data.articles || [];

      localCache[cacheKey] = {
        data: newArticles,
        hasMore: data.hasMore,
        timestamp: Date.now(),
      };

      if (pageNum === 1) {
        setArticles(newArticles);
      } else {
        setArticles(prev => [...prev, ...newArticles]);
      }
      setHasMore(data.hasMore || false);
    } catch (err) {
      setError(err.message);
      // Fallback to cached data if available
      if (cached) {
        setArticles(cached.data);
      }
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    setPage(1);
    setArticles([]);
    fetchFeed(1);
  }, [category, fetchFeed]);

  const loadMore = useCallback(() => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchFeed(nextPage);
  }, [page, fetchFeed]);

  const refresh = useCallback(() => {
    setPage(1);
    setArticles([]);
    fetchFeed(1, true);
  }, [fetchFeed]);

  return { articles, loading, error, hasMore, loadMore, refresh };
}
