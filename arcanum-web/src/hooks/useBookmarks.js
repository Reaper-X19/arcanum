import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'arcanum-bookmarks';

/**
 * Arcanum — useBookmarks Hook
 * CRUD operations on localStorage bookmarks for articles and tips
 */
export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addBookmark = useCallback((item) => {
    setBookmarks(prev => {
      if (prev.some(b => b.id === item.id)) return prev;
      return [{ ...item, savedAt: new Date().toISOString() }, ...prev];
    });
  }, []);

  const removeBookmark = useCallback((id) => {
    setBookmarks(prev => prev.filter(b => b.id !== id));
  }, []);

  const isBookmarked = useCallback((id) => {
    return bookmarks.some(b => b.id === id);
  }, [bookmarks]);

  const clearAll = useCallback(() => {
    setBookmarks([]);
  }, []);

  const exportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(bookmarks, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arcanum-vault-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [bookmarks]);

  return { bookmarks, addBookmark, removeBookmark, isBookmarked, clearAll, exportJSON };
}
