import styles from "./LoadingSkeleton.module.css";

export default function LoadingSkeleton() {
  return (
    <div className={styles.container}>
      {/* Main Card Skeleton */}
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={`${styles.shimmer} ${styles.lineSmall}`} />
            <div className={`${styles.shimmer} ${styles.lineLarge}`} />
            <div className={`${styles.shimmer} ${styles.lineMedium}`} />
            <div className={styles.badges}>
              <div className={`${styles.shimmer} ${styles.badge}`} />
              <div className={`${styles.shimmer} ${styles.badge}`} />
            </div>
          </div>
          <div className={`${styles.shimmer} ${styles.imagePlaceholder}`} />
        </div>
        <div className={styles.statsGrid}>
          <div className={styles.statBox}>
            <div className={`${styles.shimmer} ${styles.statLabel}`} />
            <div className={`${styles.shimmer} ${styles.statValue}`} />
            <div className={`${styles.shimmer} ${styles.statBar}`} />
          </div>
          <div className={styles.statBox}>
            <div className={`${styles.shimmer} ${styles.statLabel}`} />
            <div className={`${styles.shimmer} ${styles.statValue}`} />
            <div className={`${styles.shimmer} ${styles.statBar}`} />
          </div>
        </div>
      </div>

      {/* Attack Skeleton */}
      <div className={styles.sectionCard}>
        <div className={`${styles.shimmer} ${styles.sectionTitle}`} />
        <div className={styles.rows}>
          {[1, 2, 3].map((i) => (
            <div key={i} className={styles.row}>
              <div className={`${styles.shimmer} ${styles.rowName}`} />
              <div className={`${styles.shimmer} ${styles.rowType}`} />
              <div className={`${styles.shimmer} ${styles.rowDamage}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Evolution Skeleton */}
      <div className={styles.sectionCard}>
        <div className={`${styles.shimmer} ${styles.sectionTitle}`} />
        <div className={styles.evoGrid}>
          {[1, 2, 3].map((i) => (
            <div key={i} className={styles.evoCard}>
              <div className={`${styles.shimmer} ${styles.evoImage}`} />
              <div className={`${styles.shimmer} ${styles.evoName}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
