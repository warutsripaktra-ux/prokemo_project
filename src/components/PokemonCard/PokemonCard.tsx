"use client";

import { memo } from "react";
import type { Pokemon } from "@/api/graphql/types";
import { getTypeColor } from "@/lib/constants";
import styles from "./PokemonCard.module.css";

interface PokemonCardProps {
  pokemon: Pokemon;
}

function PokemonCardComponent({ pokemon }: PokemonCardProps) {
  const primaryType = pokemon.types[0] || "Normal";
  const bgColor = getTypeColor(primaryType);

  return (
    <div className={styles.card}>
      <div
        className={styles.header}
        style={{
          background: `linear-gradient(135deg, ${bgColor}dd, ${bgColor}88)`,
        }}
      >
        <div className={styles.headerContent}>
          <span className={styles.number}>#{pokemon.number}</span>
          <h2 className={styles.name}>{pokemon.name}</h2>
          <p className={styles.classification}>{pokemon.classification}</p>
          <div className={styles.types}>
            {pokemon.types.map((type) => (
              <span
                key={type}
                className={styles.typeBadge}
                style={{ background: getTypeColor(type) }}
              >
                {type}
              </span>
            ))}
          </div>
        </div>
        <div className={styles.imageWrapper}>
          <div className={styles.imageGlow} style={{ background: bgColor }} />
          <img
            src={pokemon.image}
            alt={pokemon.name}
            className={styles.image}
            loading="eager"
          />
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Max CP</span>
          <span className={styles.statValue}>{pokemon.maxCP}</span>
          <div className={styles.statBar}>
            <div
              className={styles.statFill}
              style={{
                width: `${Math.min((pokemon.maxCP / 4000) * 100, 100)}%`,
                background: `linear-gradient(90deg, ${bgColor}, ${bgColor}aa)`,
              }}
            />
          </div>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Max HP</span>
          <span className={styles.statValue}>{pokemon.maxHP}</span>
          <div className={styles.statBar}>
            <div
              className={styles.statFill}
              style={{
                width: `${Math.min((pokemon.maxHP / 4000) * 100, 100)}%`,
                background: `linear-gradient(90deg, #22c55e, #16a34a)`,
              }}
            />
          </div>
        </div>
      </div>

      <div className={styles.infoGrid}>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Height</span>
          <span className={styles.infoValue}>
            {pokemon.height.minimum} – {pokemon.height.maximum}
          </span>
        </div>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Weight</span>
          <span className={styles.infoValue}>
            {pokemon.weight.minimum} – {pokemon.weight.maximum}
          </span>
        </div>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Flee Rate</span>
          <span className={styles.infoValue}>{(pokemon.fleeRate * 100).toFixed(0)}%</span>
        </div>
      </div>

      <div className={styles.tagsSection}>
        <div className={styles.tagGroup}>
          <span className={styles.tagLabel}>Resistant</span>
          <div className={styles.tags}>
            {pokemon.resistant.map((type) => (
              <span
                key={type}
                className={styles.tag}
                style={{
                  background: `${getTypeColor(type)}22`,
                  color: getTypeColor(type),
                  borderColor: `${getTypeColor(type)}44`,
                }}
              >
                {type}
              </span>
            ))}
          </div>
        </div>
        <div className={styles.tagGroup}>
          <span className={styles.tagLabel}>Weaknesses</span>
          <div className={styles.tags}>
            {pokemon.weaknesses.map((type) => (
              <span
                key={type}
                className={styles.tag}
                style={{
                  background: `${getTypeColor(type)}22`,
                  color: getTypeColor(type),
                  borderColor: `${getTypeColor(type)}44`,
                }}
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(PokemonCardComponent);
