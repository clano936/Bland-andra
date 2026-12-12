import { get, ref } from 'firebase/database';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import Spicy from '../assets/Exporterade/Chili.png';
import Love from '../assets/Exporterade/Hjärta.png';
import clock from '../assets/Exporterade/Klocka.png';
import Drinking from '../assets/Exporterade/Öl.png';
import person from '../assets/Exporterade/Personer.png';
import Flexibel from '../assets/Exporterade/Rörlighet.png';
import smile from '../assets/Exporterade/Smile.png';
import Deep from '../assets/Exporterade/Tankebubla.png';
import { db } from '../firebase';
import type { GameProps } from '../types/game';
import { adjustSavedGames } from '../users/profile';
import { useProfile } from '../users/ProfileContext';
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

const CATEGORY_INFO: Record<string, { symbol: string }> = {
  family: { symbol: smile },
  drinking: { symbol: Drinking },
  spicy: { symbol: Spicy },
  love: { symbol: Love },
  deep: { symbol: Deep },
  flexible: { symbol: Flexibel }
};

export default function OneGamePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [game, setGame] = useState<GameProps | undefined>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isGameActive, setIsGameActive] = useState(false);
  const { profile, updateProfile } = useProfile();
  
  const isSaved = profile.saved.includes(game?.id ?? '');
  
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

  return (
    <main className={stylesPage.container}>
      <header
        className={`${styles.gameCard} ${
          // Vilken style vi har bestäms om vi har en bild eller inte
          hasImage ? styles.withImage : styles.withoutImage
        }`}
      >
        {hasImage && <img src={game.imageUrl} className={styles.gameImage} alt="" />}

        <div className={styles.navRow}>
          <button className={stylesPage.pillButton} onClick={onBack}>
            ← Alla spel
          </button>
         <button
  className={stylesPage.pillButton}
  onClick={() => updateProfile(adjustSavedGames(profile, game.id))}
>
  {isSaved ? '♥ Sparad' : '♡ Spara'}
</button>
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
        <button
          onClick={() => setIsGameActive(true)}
          className={(stylesPage.pillButton, stylesPage.starGamebutton)}
        >
          Exempel
        </button>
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
