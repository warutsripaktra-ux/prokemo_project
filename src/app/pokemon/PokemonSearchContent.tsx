/**
 * PokemonSearchContent
 * 
 * หน้าหลักสำหรับค้นหา Pokemon
 * ใช้ custom hooks แยก logic ออกจาก UI:
 * - useSearchSync: ซิงค์ค่ากับ URL
 * - usePokemon: ดึงข้อมูลจาก GraphQL + offline cache
 */
"use client";

import { useSearchSync } from "@/api/hooks/useSearchSync";
import { usePokemon } from "@/api/hooks/usePokemon";
import { SUGGESTED_POKEMON } from "@/lib/constants";
import PokemonCard from "@/components/PokemonCard/PokemonCard";
import AttackTable from "@/components/AttackTable/AttackTable";
import EvolutionChain from "@/components/EvolutionChain/EvolutionChain";
import LoadingSkeleton from "@/components/LoadingSkeleton/LoadingSkeleton";
import NotFound from "@/components/NotFound/NotFound";
import SearchBar from "@/components/SearchBar/SearchBar";
import styles from "./pokemon.module.css";

export default function PokemonSearchContent() {
  const { searchTerm } = useSearchSync();
  const { pokemon, loading, error, isOfflineData } = usePokemon(searchTerm);

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.heroSection}>
        <h1 className={styles.title}>Pokédex Search</h1>
        <p className={styles.subtitle}>
          ค้นหา Pokémon เพื่อดูสถิติ ท่าโจมตี และวิวัฒนาการ
        </p>
        <SearchBar />
      </div>

      <div className={styles.contentSection}>
        {/* สถานะว่าง — ยังไม่ได้ค้นหา */}
        {!searchTerm && (
          <div className={styles.emptyState}>
            <div className={styles.pokeball} />
            <p className={styles.emptyText}>
              พิมพ์ชื่อ Pokémon เพื่อเริ่มต้น
            </p>
            <div className={styles.suggestions}>
              <span className={styles.suggestLabel}>ลองดู:</span>
              {SUGGESTED_POKEMON.map((name) => (
                <a
                  key={name}
                  href={`/pokemon?search=${name.toLowerCase()}`}
                  className={styles.suggestionChip}
                >
                  {name}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* กำลังโหลด */}
        {searchTerm && loading && <LoadingSkeleton />}

        {/* เกิดข้อผิดพลาด */}
        {searchTerm && error && (
          <div className={styles.errorState}>
            <p>เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง</p>
            <p className={styles.errorDetail}>{error}</p>
          </div>
        )}

        {/* ไม่พบ Pokemon */}
        {searchTerm && !loading && !pokemon && !error && (
          <NotFound searchTerm={searchTerm} />
        )}

        {/* แสดง banner ถ้าใช้ข้อมูล offline */}
        {isOfflineData && (
          <div className={styles.offlineBanner}>
            📡 กำลังแสดงข้อมูลจาก cache (ออฟไลน์)
          </div>
        )}

        {/* แสดงข้อมูล Pokemon */}
        {pokemon && (
          <div className={styles.resultGrid}>
            <PokemonCard pokemon={pokemon} />
            <AttackTable attacks={pokemon.attacks} />
            <EvolutionChain
              evolutions={pokemon.evolutions}
              evolutionRequirements={pokemon.evolutionRequirements}
              currentPokemonName={pokemon.name}
            />
          </div>
        )}
      </div>

      <footer className={styles.footer}>
        <p>
          ข้อมูลจาก{" "}
          <a href="https://graphql-pokemon2.vercel.app/" target="_blank" rel="noopener noreferrer">
            GraphQL Pokémon API
          </a>
          {" "}• สร้างด้วย Next.js + Apollo Client
        </p>
      </footer>
    </div>
  );
}
