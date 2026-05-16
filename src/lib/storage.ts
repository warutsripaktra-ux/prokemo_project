/**
 * LocalStorage Utilities
 * 
 * Provides offline UX support:
 * - Search history (recent searches with deduplication)
 * - Pokemon data cache (24h TTL for offline access)
 * 
 * All operations are wrapped in try-catch for SSR safety
 * and graceful fallback in private browsing mode.
 */

import {
  STORAGE_KEYS,
  MAX_SEARCH_HISTORY,
  CACHE_EXPIRY_MS,
} from "./constants";

// ─── Search History ──────────────────────────────────────

export function getSearchHistory(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addSearchHistory(term: string): void {
  if (typeof window === "undefined") return;
  try {
    const history = getSearchHistory();
    const filtered = history.filter(
      (h) => h.toLowerCase() !== term.toLowerCase()
    );
    filtered.unshift(term);
    localStorage.setItem(
      STORAGE_KEYS.SEARCH_HISTORY,
      JSON.stringify(filtered.slice(0, MAX_SEARCH_HISTORY))
    );
  } catch {
    // silently fail (private browsing, quota exceeded, etc.)
  }
}

export function clearSearchHistory(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEYS.SEARCH_HISTORY);
  } catch {
    // silently fail
  }
}

// ─── Pokemon Data Cache (Offline Support) ────────────────

interface CacheEntry {
  data: unknown;
  timestamp: number;
}

export function getCachedPokemon(name: string): unknown | null {
  if (typeof window === "undefined") return null;
  try {
    const cache = localStorage.getItem(STORAGE_KEYS.POKEMON_CACHE);
    if (!cache) return null;
    const parsed: Record<string, CacheEntry> = JSON.parse(cache);
    const entry = parsed[name.toLowerCase()];
    if (!entry) return null;
    if (Date.now() - entry.timestamp > CACHE_EXPIRY_MS) {
      // Expired — clean up this entry
      delete parsed[name.toLowerCase()];
      localStorage.setItem(STORAGE_KEYS.POKEMON_CACHE, JSON.stringify(parsed));
      return null;
    }
    return entry.data;
  } catch {
    return null;
  }
}

export function setCachedPokemon(name: string, data: unknown): void {
  if (typeof window === "undefined") return;
  try {
    const cache = localStorage.getItem(STORAGE_KEYS.POKEMON_CACHE);
    const parsed: Record<string, CacheEntry> = cache ? JSON.parse(cache) : {};
    parsed[name.toLowerCase()] = { data, timestamp: Date.now() };
    localStorage.setItem(STORAGE_KEYS.POKEMON_CACHE, JSON.stringify(parsed));
  } catch {
    // silently fail
  }
}

export function clearPokemonCache(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEYS.POKEMON_CACHE);
  } catch {
    // silently fail
  }
}
