import type { GameProps } from '../types/game';
import styles from './GameList.module.css';
import OneGame from './OneGame';

interface GameListProps {
  games: GameProps[];
  loading: boolean;
   heading?: string;
}

export default function GameList({ games, loading, heading = 'rekommenderat'}: GameListProps) {
  if (loading) {
    return (
      <section className={styles.gameSection}>
        <p className={styles.message}>Hämtar spel från databasen...</p>
      </section>
    );
  }

  if (games.length === 0) {
    return (
      <section className={styles.gameSection}>
        <p className={styles.message}>Inga spel matchade din sökning.</p>
      </section>
    );
  }

  return (
    <main className={styles.gameSection}>
      <h2 className={styles.heading}>{heading}</h2>

      <div className={styles.gameGrid}>
        {games.map((game) => (
          <OneGame key={game.id} game={game} />
        ))}
      </div>
    </main>
  );
}