import { useState, useCallback } from 'react';
import { RecentSearch } from '../types';

const STORAGE_KEY = 'filtroexpert:recent-searches';
const MAX_ITEMS = 5;

function load(): RecentSearch[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as RecentSearch[]) : [];
  } catch {
    return [];
  }
}

function save(searches: RecentSearch[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(searches));
  } catch {
    /* ignore */
  }
}

export function useRecentSearches() {
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>(load);

  const addSearch = useCallback((query: string) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter(
        (s) => s.query.toLowerCase() !== query.toLowerCase(),
      );
      const updated: RecentSearch[] = [
        { id: crypto.randomUUID(), query, timestamp: Date.now() },
        ...filtered,
      ].slice(0, MAX_ITEMS);
      save(updated);
      return updated;
    });
  }, []);

  return { recentSearches, addSearch };
}
