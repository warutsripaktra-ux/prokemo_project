/**
 * GraphQL Response Types
 * 
 * TypeScript interfaces ที่สอดคล้องกับ GraphQL schema
 * ใช้สำหรับ type-safe queries และ component props
 */

export interface PokemonDimension {
  minimum: string;
  maximum: string;
}

export interface Attack {
  name: string;
  type: string;
  damage: number;
}

export interface PokemonAttacks {
  fast: Attack[];
  special: Attack[];
}

export interface PokemonEvolution {
  id: string;
  number: string;
  name: string;
  image: string;
  types: string[];
}

export interface EvolutionRequirement {
  amount: number;
  name: string;
}

export interface Pokemon {
  id: string;
  number: string;
  name: string;
  weight: PokemonDimension;
  height: PokemonDimension;
  classification: string;
  types: string[];
  resistant: string[];
  weaknesses: string[];
  fleeRate: number;
  maxCP: number;
  maxHP: number;
  image: string;
  attacks: PokemonAttacks;
  evolutions: PokemonEvolution[] | null;
  evolutionRequirements: EvolutionRequirement | null;
}

export interface GetPokemonData {
  pokemon: Pokemon | null;
}

export interface GetPokemonVars {
  name: string;
}

export interface PokemonListItem {
  id: string;
  number: string;
  name: string;
  image: string;
  types: string[];
  maxCP: number;
  maxHP: number;
}

export interface GetPokemonsData {
  pokemons: PokemonListItem[];
}

export interface GetPokemonsVars {
  first: number;
}
