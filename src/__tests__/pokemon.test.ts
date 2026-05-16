import fetch from "cross-fetch";

/**
 * Pokemon Type Tests
 * 
 * ทดสอบว่า Pokemon แต่ละตัวมี type ตรงตามที่กำหนด:
 * - Bulbasaur = Grass
 * - Charmander = Fire
 * - Squirtle = Water
 * 
 * ใช้ fetch ตรงไปที่ GraphQL API เพื่อทดสอบข้อมูลจริง
 */

const GRAPHQL_ENDPOINT = "https://graphql-pokemon2.vercel.app/";

const POKEMON_QUERY = `
  query GetPokemon($name: String!) {
    pokemon(name: $name) {
      id
      name
      types
    }
  }
`;

async function fetchPokemon(name: string) {
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: POKEMON_QUERY,
      variables: { name },
    }),
  });

  const json = await response.json();
  return json.data.pokemon;
}

describe("Pokemon Type Tests - ทดสอบประเภทของ Pokemon", () => {
  it("Bulbasaur ต้องเป็น type Grass", async () => {
    const pokemon = await fetchPokemon("Bulbasaur");

    expect(pokemon).not.toBeNull();
    expect(pokemon.name).toBe("Bulbasaur");
    expect(pokemon.types).toContain("Grass");
  });

  it("Charmander ต้องเป็น type Fire", async () => {
    const pokemon = await fetchPokemon("Charmander");

    expect(pokemon).not.toBeNull();
    expect(pokemon.name).toBe("Charmander");
    expect(pokemon.types).toContain("Fire");
  });

  it("Squirtle ต้องเป็น type Water", async () => {
    const pokemon = await fetchPokemon("Squirtle");

    expect(pokemon).not.toBeNull();
    expect(pokemon.name).toBe("Squirtle");
    expect(pokemon.types).toContain("Water");
  });
});

describe("Pokemon Data Tests - ทดสอบความถูกต้องของข้อมูล", () => {
  it("ค้นหา Pokemon ที่ไม่มีจริงต้อง return null", async () => {
    const pokemon = await fetchPokemon("NotARealPokemon");
    expect(pokemon).toBeNull();
  });

  it("Bulbasaur ต้องมี type Poison ด้วย", async () => {
    const pokemon = await fetchPokemon("Bulbasaur");
    expect(pokemon.types).toContain("Poison");
    expect(pokemon.types).toHaveLength(2);
  });
});
