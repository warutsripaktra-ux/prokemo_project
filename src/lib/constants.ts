/**
 * Pokemon Type Color Constants
 * 
 * Color mappings for all 18 Pokemon types.
 * Used across PokemonCard, AttackTable, and EvolutionChain components.
 */

export const TYPE_COLORS: Record<string, string> = {
  Normal: "#A8A77A",
  Fire: "#EE8130",
  Water: "#6390F0",
  Electric: "#F7D02C",
  Grass: "#7AC74C",
  Ice: "#96D9D6",
  Fighting: "#C22E28",
  Poison: "#A33EA1",
  Ground: "#E2BF65",
  Flying: "#A98FF3",
  Psychic: "#F95587",
  Bug: "#A6B91A",
  Rock: "#B6A136",
  Ghost: "#735797",
  Dragon: "#6F35FC",
  Dark: "#705746",
  Steel: "#B7B7CE",
  Fairy: "#D685AD",
};

export function getTypeColor(type: string): string {
  return TYPE_COLORS[type] || "#777";
}

/**
 * Suggested Pokemon for the empty search state
 */
export const SUGGESTED_POKEMON = [
  "Pikachu",
  "Charizard",
  "Mewtwo",
  "Bulbasaur",
  "Gengar",
] as const;

/**
 * LocalStorage keys
 */
export const STORAGE_KEYS = {
  SEARCH_HISTORY: "pokemon_search_history",
  POKEMON_CACHE: "pokemon_cache",
} as const;

export const MAX_SEARCH_HISTORY = 10;
export const CACHE_EXPIRY_MS = 24 * 60 * 60 * 1000; // 24 hours
