import { get, ref } from 'firebase/database';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import Spicy from '../assets/Exporterade/Chili.png';
import Deep from '../assets/Exporterade/Hjärna.png';
import Love from '../assets/Exporterade/Hjärta.png';
import clock from '../assets/Exporterade/Klocka.png';
import Drinking from '../assets/Exporterade/Öl.png';
import person from '../assets/Exporterade/Personer.png';
import Flexibel from '../assets/Exporterade/Rörlighet.png';
import { db } from '../firebase';
import type { GameProps } from '../types/game';
import styles from './OneGame.module.css';
import OneGameCardDeck from './OneGameCardDeck';
import stylesPage from './OneGamePage.module.css';

async function getGameById(id: string | undefined): Promise<GameProps | undefined> {
  if (!id) {
    return undefined;
  }

  const snapshot = await get(ref(db, `games/${id}`));
  if (!snapshot.exists()) {
    return undefined;
  }

  return { ...snapshot.val(), id } as GameProps;
}

const CATEGORY_INFO: Record<string, { label: string; symbol: string }> = {
  family: { label: 'Familj', symbol: 'F' },
  drinking: { label: 'Fest', symbol: Drinking },
  spicy: { label: 'Spicy', symbol: Spicy },
  love: { label: 'Kärlek', symbol: Love },
  deep: { label: 'Djup', symbol: Deep },
  flexible: { label: 'Flexibel', symbol: Flexibel }
};

export default function OneGamePage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [game, setGame] = useState<GameProps | undefined>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isGameActive, setIsGameActive] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchGame() {
      setLoading(true);
      setError(null);
      try {
        const result = await getGameById(id);
        if (!cancelled) {
          setGame(result);
        }
      } catch {
        if (!cancelled) {
          setError('Kunde inte hämta spelet.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchGame();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return <p>Laddar spel...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }
  if (!game) {
    return <p>Spelet finns inte.</p>;
  }

  function onBack() {
    void navigate('/');
  }
  const hasImage = game.imageUrl !== 'bild';

  console.log(game.imageUrl);

  return (
    <main className={stylesPage.container}>
      <header
        className={`${styles.gameCard} ${
          // Vilken style vi har bestäms om vi har en bild eller inte
          hasImage ? styles.withImage : styles.withoutImage
        }`}
      >
        {hasImage && (
          <img src={'.' + game.imageUrl} className={styles.gameImage} alt="" />
        )}

        <div className={styles.navRow}>
          <button className={stylesPage.pillButton} onClick={onBack}>
            ← Alla spel
          </button>
          <button className={stylesPage.pillButton}>♡ Spara</button>
        </div>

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
              const { label, symbol } = CATEGORY_INFO[key];

              return (
                <span key={key} className={styles.categoryBage}>
                  <img src={symbol} alt="" />
                  <span>{label}</span>
                </span>
              );
            })}
        </div>
      </header>

      {/**Rules */}
      <ol className={stylesPage.rulesList}>
        {Object.entries(game.rules).map(([ruleKey, ruleText], index) => (
          /* ruleKey är t.ex. "rule1", vilket ESLint älskar! */
          <li key={ruleKey} className={stylesPage.ruleCard}>
            {/* index + 1 visar snyggt 1, 2, 3... för användaren */}
            <span className={stylesPage.ruleNumber}>{index + 1}</span>
            <p className={stylesPage.ruleText}>{ruleText.trim()}</p>
          </li>
        ))}
      </ol>

      {/* Visa bara startknappen om spelet faktiskt har kort */}
      {game.hasCards && game.cards && game.cards.length > 0 && (
        <div style={{ padding: '0 1.25rem', marginBottom: '1.5rem' }}>
          <button
            className={styles.pillButton}
            style={{
              width: '100%',
              padding: '1rem',
              background: 'linear-gradient(135deg, #f97316, #ea580c)',
              color: 'white',
              fontSize: '1.1rem'
            }}
            onClick={() => setIsGameActive(true)}
          >
            🎮 Starta spelet & visa kort
          </button>
        </div>
      )}

      {/* Kortleks-overlayen när spelet är igång */}
      {isGameActive && game.cards && (
        <OneGameCardDeck
          cards={game.cards}
          gameName={game.name}
          onClose={() => setIsGameActive(false)}
        />
      )}

      {/* ...regellistan m.m... */}
    </main>
  );
}
