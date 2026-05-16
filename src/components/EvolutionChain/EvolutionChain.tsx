"use client";

import { memo, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { PokemonEvolution, EvolutionRequirement } from "@/api/graphql/types";
import { getTypeColor } from "@/lib/constants";
import styles from "./EvolutionChain.module.css";

interface EvolutionChainProps {
  evolutions: PokemonEvolution[] | null;
  evolutionRequirements: EvolutionRequirement | null;
  currentPokemonName: string;
}

function EvolutionChainComponent({
  evolutions,
  evolutionRequirements,
  currentPokemonName,
}: EvolutionChainProps) {
  const router = useRouter();

  const handleEvolutionClick = useCallback(
    (name: string) => {
      router.push(`/pokemon?search=${encodeURIComponent(name.toLowerCase())}`);
    },
    [router]
  );

  if (!evolutions || evolutions.length === 0) {
    return (
      <div className={styles.container}>
        <h3 className={styles.sectionTitle}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 3v18M3 12h18" />
          </svg>
          Evolutions
        </h3>
        <div className={styles.noEvolutions}>
          <p>This Pokémon has no further evolutions.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.sectionTitle}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="17 1 21 5 17 9" />
          <path d="M3 11V9a4 4 0 0 1 4-4h14" />
          <polyline points="7 23 3 19 7 15" />
          <path d="M21 13v2a4 4 0 0 1-4 4H3" />
        </svg>
        Evolutions
      </h3>

      {evolutionRequirements && (
        <div className={styles.requirements}>
          <span className={styles.requirementLabel}>Requirement:</span>
          <span className={styles.requirementValue}>
            {evolutionRequirements.amount} {evolutionRequirements.name}
          </span>
        </div>
      )}

      <div className={styles.evolutionGrid}>
        {evolutions.map((evo, idx) => {
          const primaryType = evo.types?.[0] || "Normal";
          const bgColor = getTypeColor(primaryType);
          const isCurrent = evo.name.toLowerCase() === currentPokemonName.toLowerCase();

          return (
            <button
              key={evo.id || idx}
              className={`${styles.evolutionCard} ${isCurrent ? styles.current : ""}`}
              onClick={() => handleEvolutionClick(evo.name)}
              id={`evolution-${evo.name.toLowerCase()}`}
              style={{
                "--evo-color": bgColor,
              } as React.CSSProperties}
            >
              {idx > 0 && (
                <div className={styles.arrow}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              )}
              <div className={styles.evoImageWrapper}>
                <div className={styles.evoImageGlow} style={{ background: bgColor }} />
                <img
                  src={evo.image}
                  alt={evo.name}
                  className={styles.evoImage}
                  loading="lazy"
                />
              </div>
              <span className={styles.evoNumber}>#{evo.number}</span>
              <span className={styles.evoName}>{evo.name}</span>
              {evo.types && (
                <div className={styles.evoTypes}>
                  {evo.types.map((type) => (
                    <span
                      key={type}
                      className={styles.evoTypeBadge}
                      style={{ background: getTypeColor(type) }}
                    >
                      {type}
                    </span>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default memo(EvolutionChainComponent);
