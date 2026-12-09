// src/components/GameCardDeck.tsx
import { useRef, useState } from 'react';
import TinderCard from 'react-tinder-card';

interface TinderCardAPI {
  swipe: (dir?: 'left' | 'right' | 'up' | 'down') => Promise<void>;
  restoreCard: () => Promise<void>;
}

import styles from './OneGameCardDeck.module.css';

interface OneGameCardDeckProps {
  cards: string[];
  gameName: string;
  onClose: () => void;
}

export default function OneGameCardDeck({
  cards,
  gameName,
  onClose
}: OneGameCardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardRef = useRef<TinderCardAPI>(null);

  function handleNext() {
    void cardRef.current?.swipe('right');
  }

  function handleCardLeftScreen() {
    setCurrentIndex((prev) => prev + 1);
  }

  // Alla kort har visats
  if (currentIndex >= cards.length) {
    return (
      <div className={styles.overlay}>
        <div className={styles.deckContainer}>
          <h2>Alla kort är spelade!</h2>
          <button onClick={onClose}>Stäng</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.deckContainer}>
        <div className={styles.header}>
          <span className={styles.deckTitle}>{gameName}</span>
          <button onClick={onClose}>✕</button>
        </div>

        <TinderCard
          ref={cardRef}
          key={currentIndex}
          onCardLeftScreen={handleCardLeftScreen}
          preventSwipe={['up', 'down']}
          swipeRequirementType="position"
          swipeThreshold={100}
        >
          <div className={styles.card}>
            <span className={styles.cardBadge}>
              Kort {currentIndex + 1} av {cards.length}
            </span>

            <p className={styles.cardText}>{cards[currentIndex]}</p>
          </div>
        </TinderCard>
        <div className={styles.footerControls}>
          <span className={styles.hintText}>Svep kortet</span>

          <button className={styles.actionBtnDone} onClick={handleNext}>
            Nästa →
          </button>
        </div>
      </div>
    </div>
  );
}
