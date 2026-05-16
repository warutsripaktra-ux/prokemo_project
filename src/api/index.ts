/**
 * API Layer - Barrel Export
 * 
 * จุดเดียวสำหรับ import ทุกอย่างที่เกี่ยวกับ API
 * Component ควร import จาก '@/api' แทนที่จะ import ลึก
 */
export { apolloClient } from "./graphql/client";
export { GET_POKEMON, GET_POKEMONS } from "./graphql/queries";
export type {
  Pokemon,
  PokemonAttacks,
  Attack,
  PokemonEvolution,
  EvolutionRequirement,
  PokemonDimension,
  PokemonListItem,
  GetPokemonData,
  GetPokemonVars,
  GetPokemonsData,
  GetPokemonsVars,
} from "./graphql/types";
export { usePokemon } from "./hooks/usePokemon";
export { useSearchSync } from "./hooks/useSearchSync";
