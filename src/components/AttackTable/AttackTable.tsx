"use client";

import { memo } from "react";
import type { PokemonAttacks } from "@/api/graphql/types";
import { getTypeColor } from "@/lib/constants";
import styles from "./AttackTable.module.css";

interface AttackTableProps {
  attacks: PokemonAttacks;
}

function AttackTableComponent({ attacks }: AttackTableProps) {
  return (
    <div className={styles.container}>
      <h3 className={styles.sectionTitle}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
        Attacks
      </h3>

      {attacks.fast && attacks.fast.length > 0 && (
        <div className={styles.attackGroup}>
          <h4 className={styles.groupTitle}>Fast Attacks</h4>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Damage</th>
                </tr>
              </thead>
              <tbody>
                {attacks.fast.map((attack, idx) => (
                  <tr key={`fast-${idx}`} className={styles.row}>
                    <td className={styles.attackName}>{attack.name}</td>
                    <td>
                      <span
                        className={styles.typeBadge}
                        style={{
                          background: `${getTypeColor(attack.type)}22`,
                          color: getTypeColor(attack.type),
                          borderColor: `${getTypeColor(attack.type)}44`,
                        }}
                      >
                        {attack.type}
                      </span>
                    </td>
                    <td>
                      <span className={styles.damage}>{attack.damage}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {attacks.special && attacks.special.length > 0 && (
        <div className={styles.attackGroup}>
          <h4 className={styles.groupTitle}>Special Attacks</h4>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Damage</th>
                </tr>
              </thead>
              <tbody>
                {attacks.special.map((attack, idx) => (
                  <tr key={`special-${idx}`} className={styles.row}>
                    <td className={styles.attackName}>{attack.name}</td>
                    <td>
                      <span
                        className={styles.typeBadge}
                        style={{
                          background: `${getTypeColor(attack.type)}22`,
                          color: getTypeColor(attack.type),
                          borderColor: `${getTypeColor(attack.type)}44`,
                        }}
                      >
                        {attack.type}
                      </span>
                    </td>
                    <td>
                      <span className={styles.damage}>{attack.damage}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default memo(AttackTableComponent);
