import { Link } from 'react-router';

import Spicy from '../assets/Exporterade/Chili.png';
import Love from '../assets/Exporterade/Hjärta.png';
import clock from '../assets/Exporterade/Klocka.png';
import Drinking from '../assets/Exporterade/Öl.png';
import person from '../assets/Exporterade/Personer.png';
import Flexibel from '../assets/Exporterade/Rörlighet.png';
import smile from '../assets/Exporterade/Smile.png';
import Deep from '../assets/Exporterade/Tankebubla.png';
import type { GameProps } from '../types/game';
import styles from './OneGame.module.css';

interface OneGameProps {
  game: GameProps;
}

const CATEGORY_INFO: Record<string, { symbol: string }> = {
  family: { symbol: smile },
  drinking: { symbol: Drinking },
  spicy: { symbol: Spicy },
  love: { symbol: Love },
  deep: { symbol: Deep },
  flexible: { symbol: Flexibel }
};

export default function OneGame({ game }: OneGameProps) {
  const hasImage = game.imageUrl !== 'bild';
  console.log('Spelbild:', game.name, game.imageUrl);
  return (
    <Link
      to={`/game/${game.id}`}
      className={`${styles.gameCard} ${
        // Vilken style vi har bestäms om vi har en bild eller inte
        hasImage ? styles.withImage : styles.withoutImage
      }`}
    >
      {hasImage && <img src={game.imageUrl} className={styles.gameImage} alt="" />}

      <div className={styles.content}>
        <h3 className={styles.title}>{game.name}</h3>
        <p className={styles.description}>{game.description}</p>
      </div>

      <div className={styles.categoryBageRow}>
        <span className={styles.categoryBage}>
          <img src={person} alt="" style={{ height: '18px', width: '18px' }} />{' '}
          {game.minPeople}–{game.maxPeople}
        </span>

        <span className={styles.categoryBage}>
          <img src={clock} alt="" /> {game.time} min
        </span>

        {Object.entries(game.categories)
          .filter(([key, isActive]) => isActive && key in CATEGORY_INFO)
          .map(([key]) => {
            const { symbol } = CATEGORY_INFO[key];

            return (
              <span
                key={key}
                className={styles.figure}
                style={{ background: ' #f9741600' }}
              >
                <img src={symbol} alt="" />
              </span>
            );
          })}
      </div>
    </Link>
  );
}
