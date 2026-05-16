import { Suspense } from "react";
import type { Metadata } from "next";
import PokemonSearchContent from "./PokemonSearchContent";

export const metadata: Metadata = {
  title: "Pokemon Search | Search Pokemon FM Tech",
  description:
    "Search for any Pokemon by name and explore detailed stats, attacks, evolutions and more. Powered by GraphQL and Next.js.",
};

export default function PokemonPage() {
  return (
    <Suspense
      fallback={
        <div style={{ textAlign: "center", padding: "100px 24px", color: "rgba(255,255,255,0.5)" }}>
          Loading...
        </div>
      }
    >
      <PokemonSearchContent />
    </Suspense>
  );
}
