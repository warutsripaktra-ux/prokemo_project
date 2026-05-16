import styles from "./NotFound.module.css";

interface NotFoundProps {
  searchTerm: string;
}

export default function NotFound({ searchTerm }: NotFoundProps) {
  return (
    <div className={styles.container} id="pokemon-not-found">
      <div className={styles.iconWrapper}>
        <svg
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className={styles.icon}
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m15 9-6 6" />
          <path d="m9 9 6 6" />
        </svg>
      </div>
      <h2 className={styles.title}>Pokémon Not Found</h2>
      <p className={styles.message}>
        No Pokémon matching &ldquo;<span className={styles.term}>{searchTerm}</span>&rdquo; was found.
      </p>
      <p className={styles.hint}>
        Try searching for a valid Pokémon name like <strong>Pikachu</strong>,{" "}
        <strong>Charmander</strong>, or <strong>Bulbasaur</strong>.
      </p>
    </div>
  );
}
